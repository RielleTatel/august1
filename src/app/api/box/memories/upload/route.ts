import crypto from "crypto";
import { NextResponse } from "next/server";
import { resolveAuthorizedBoxId } from "@/lib/serverAuth";
import { getSupabaseAdminClient } from "@/lib/supabase";

const BUCKET = "picnic-memories";

export async function POST(request: Request) {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }

  const boxId = await resolveAuthorizedBoxId(request);
  if (!boxId) {
    return NextResponse.json({ error: "Box is locked." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Expected multipart form data." }, { status: 400 });
  }

  const mainFile = formData.get("main");
  const thumbFile = formData.get("thumb");
  if (!(mainFile instanceof Blob) || !(thumbFile instanceof Blob)) {
    return NextResponse.json(
      { error: "Missing compressed photo files." },
      { status: 400 }
    );
  }

  const mime = mainFile.type || "image/webp";
  const ext = mime.includes("webp") ? "webp" : mime.includes("png") ? "png" : "jpg";
  const fileId = crypto.randomUUID();
  const mainPath = `${boxId}/${fileId}.${ext}`;
  const thumbPath = `${boxId}/${fileId}_thumb.${ext}`;

  const [mainBuf, thumbBuf] = await Promise.all([
    Buffer.from(await mainFile.arrayBuffer()),
    Buffer.from(await thumbFile.arrayBuffer()),
  ]);

  const [mainUpload, thumbUpload] = await Promise.all([
    admin.storage.from(BUCKET).upload(mainPath, mainBuf, {
      contentType: mime,
      cacheControl: "31536000",
      upsert: false,
    }),
    admin.storage.from(BUCKET).upload(thumbPath, thumbBuf, {
      contentType: mime,
      cacheControl: "31536000",
      upsert: false,
    }),
  ]);

  if (mainUpload.error || thumbUpload.error) {
    return NextResponse.json(
      {
        error:
          mainUpload.error?.message ||
          thumbUpload.error?.message ||
          "Upload failed.",
      },
      { status: 500 }
    );
  }

  const mainUrl = admin.storage.from(BUCKET).getPublicUrl(mainPath).data.publicUrl;
  const thumbUrl = admin.storage.from(BUCKET).getPublicUrl(thumbPath).data.publicUrl;

  return NextResponse.json({ image_url: mainUrl, thumb_url: thumbUrl });
}
