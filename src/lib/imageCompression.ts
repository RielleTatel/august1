export interface CompressedPhotoResult {
  mainBlob: Blob;
  thumbBlob: Blob;
  mainDataUrl: string;
  thumbDataUrl: string;
  originalBytes: number;
  compressedBytes: number;
  thumbBytes: number;
  width: number;
  height: number;
  mimeType: string;
}

function loadImageElement(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Canvas failed to produce image blob."));
      },
      mimeType,
      quality
    );
  });
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Failed to encode image as Data URL."));
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function pickPreferredMimeType(): string {
  if (typeof document === "undefined") return "image/jpeg";
  const probe = document.createElement("canvas");
  probe.width = 2;
  probe.height = 2;
  try {
    const dataUrl = probe.toDataURL("image/webp");
    if (dataUrl.startsWith("data:image/webp")) {
      return "image/webp";
    }
  } catch {
    // Fallback to JPEG
  }
  return "image/jpeg";
}

function drawResized(
  source: CanvasImageSource,
  srcWidth: number,
  srcHeight: number,
  maxDimension: number
): { canvas: HTMLCanvasElement; width: number; height: number } {
  const longest = Math.max(srcWidth, srcHeight);
  const scale = longest > maxDimension ? maxDimension / longest : 1;
  const width = Math.max(1, Math.round(srcWidth * scale));
  const height = Math.max(1, Math.round(srcHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas context unavailable.");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, width, height);

  return { canvas, width, height };
}

/**
 * Compresses an uploaded photo entirely on the client using HTML5 Canvas,
 * returning both a crisp full photo (<= 1400px) and a fast mobile thumbnail (<= 440px).
 */
export async function compressPhotoClientSide(
  file: File,
  options?: {
    maxDimension?: number;
    thumbDimension?: number;
    quality?: number;
    thumbQuality?: number;
  }
): Promise<CompressedPhotoResult> {
  const maxDimension = options?.maxDimension ?? 1400;
  const thumbDimension = options?.thumbDimension ?? 440;
  const quality = options?.quality ?? 0.82;
  const thumbQuality = options?.thumbQuality ?? 0.72;
  const mimeType = pickPreferredMimeType();

  let source: CanvasImageSource;
  let srcWidth: number;
  let srcHeight: number;
  let bitmapToClose: ImageBitmap | null = null;

  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file, {
        imageOrientation: "from-image",
      });
      bitmapToClose = bitmap;
      source = bitmap;
      srcWidth = bitmap.width;
      srcHeight = bitmap.height;
    } catch {
      const img = await loadImageElement(file);
      source = img;
      srcWidth = img.naturalWidth || img.width;
      srcHeight = img.naturalHeight || img.height;
    }
  } else {
    const img = await loadImageElement(file);
    source = img;
    srcWidth = img.naturalWidth || img.width;
    srcHeight = img.naturalHeight || img.height;
  }

  try {
    const main = drawResized(source, srcWidth, srcHeight, maxDimension);
    const thumb = drawResized(source, srcWidth, srcHeight, thumbDimension);

    const [mainBlob, thumbBlob] = await Promise.all([
      canvasToBlob(main.canvas, mimeType, quality),
      canvasToBlob(thumb.canvas, mimeType, thumbQuality),
    ]);

    const [mainDataUrl, thumbDataUrl] = await Promise.all([
      blobToDataUrl(mainBlob),
      blobToDataUrl(thumbBlob),
    ]);

    return {
      mainBlob,
      thumbBlob,
      mainDataUrl,
      thumbDataUrl,
      originalBytes: file.size,
      compressedBytes: mainBlob.size,
      thumbBytes: thumbBlob.size,
      width: main.width,
      height: main.height,
      mimeType,
    };
  } finally {
    bitmapToClose?.close();
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}
