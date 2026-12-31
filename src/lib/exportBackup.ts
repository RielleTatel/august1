import JSZip from "jszip";
import { isMemoryLocked, type Box, type Memory } from "@/types/picnic";

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 36) || "memory"
  );
}

function extensionFromMime(mime: string, fallbackUrl?: string | null): string {
  if (mime.includes("webp")) return "webp";
  if (mime.includes("png")) return "png";
  if (mime.includes("jpeg") || mime.includes("jpg")) return "jpg";
  if (fallbackUrl) {
    const match = fallbackUrl.match(/\.(webp|png|jpe?g)(\?|$)/i);
    if (match) return match[1].toLowerCase().replace("jpeg", "jpg");
  }
  return "jpg";
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function buildMetadataPayload(box: Box, memories: Memory[]) {
  const nowMs = Date.now();
  return {
    schema_version: 1,
    exported_at: new Date(nowMs).toISOString(),
    app: "Picnic Lunchbox",
    box: {
      id: box.id,
      pinned_photo_id: box.pinned_photo_id,
      countdown_label: box.countdown_label,
      countdown_date: box.countdown_date,
    },
    memories: memories.map((m) => {
      const locked = isMemoryLocked(m, nowMs);
      return {
        id: m.id,
        compartment: m.compartment,
        caption: locked ? "[Time-locked Packed Lunch]" : m.caption,
        back_note: locked ? "" : m.back_note,
        taken_at: m.taken_at,
        unlock_at: m.unlock_at,
        is_stashed: m.is_stashed,
        opened_at: m.opened_at,
        created_at: m.created_at,
        has_photo: Boolean(!locked && m.image_url),
        photo_url: locked ? null : m.image_url,
      };
    }),
  };
}

export function exportMemoriesAsJson(box: Box, memories: Memory[]): void {
  const payload = buildMetadataPayload(box, memories);
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const stamp = new Date().toISOString().slice(0, 10);
  triggerDownload(blob, `picnic-lunchbox-${stamp}.json`);
}

export interface ZipExportProgress {
  done: number;
  total: number;
  label: string;
}

export async function exportMemoriesAsZip(
  box: Box,
  memories: Memory[],
  onProgress?: (progress: ZipExportProgress) => void
): Promise<{ photoCount: number; skippedCount: number }> {
  const zip = new JSZip();
  const photosFolder = zip.folder("photos");
  const nowMs = Date.now();
  const exportablePhotos = memories.filter(
    (m) => !isMemoryLocked(m, nowMs) && Boolean(m.image_url)
  );

  let photoCount = 0;
  let skippedCount = 0;
  const manifestLinks: Record<string, string> = {};

  for (let i = 0; i < exportablePhotos.length; i++) {
    const memory = exportablePhotos[i];
    onProgress?.({
      done: i,
      total: exportablePhotos.length,
      label: `Packing photo ${i + 1} of ${exportablePhotos.length}…`,
    });

    try {
      const response = await fetch(memory.image_url!);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      const ext = extensionFromMime(blob.type, memory.image_url);
      const datePrefix = memory.taken_at || memory.created_at.slice(0, 10);
      const fileName = `${String(i + 1).padStart(2, "0")}-${memory.compartment}-${datePrefix}-${slugify(
        memory.caption
      )}.${ext}`;
      photosFolder?.file(fileName, blob);
      manifestLinks[memory.id] = `photos/${fileName}`;
      photoCount += 1;
    } catch {
      skippedCount += 1;
    }
  }

  onProgress?.({
    done: exportablePhotos.length,
    total: exportablePhotos.length,
    label: "Sealing ZIP bundle…",
  });

  const payload = buildMetadataPayload(box, memories);
  const enriched = {
    ...payload,
    memories: payload.memories.map((m) => ({
      ...m,
      zip_photo_path: manifestLinks[m.id] ?? null,
    })),
  };

  zip.file("picnic-lunchbox-backup.json", JSON.stringify(enriched, null, 2));
  zip.file(
    "README.txt",
    [
      "Picnic Lunchbox Backup Bundle",
      `Exported: ${payload.exported_at}`,
      `Total memories: ${memories.length}`,
      `Included photos: ${photoCount}`,
      "",
      "All captions, back-of-photo notes, dates, and lid settings live in picnic-lunchbox-backup.json.",
      "Unlocked photos are stored in the photos/ directory.",
    ].join("\n")
  );

  const zipBlob = await zip.generateAsync({ type: "blob" });
  const stamp = new Date().toISOString().slice(0, 10);
  triggerDownload(zipBlob, `picnic-lunchbox-backup-${stamp}.zip`);

  return { photoCount, skippedCount };
}
