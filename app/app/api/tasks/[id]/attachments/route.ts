import { NextResponse } from "next/server";
import { PutObjectCommand, ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3, BUCKET } from "@/lib/storage";

// GET: list attachments for a task
export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const result = await s3.send(
    new ListObjectsV2Command({ Bucket: BUCKET, Prefix: `task-${id}/` })
  );

  const files = await Promise.all(
    (result.Contents ?? []).map(async (obj) => ({
      key: obj.Key,
      size: obj.Size,
      downloadUrl: await getSignedUrl(
        s3,
        new GetObjectCommand({ Bucket: BUCKET, Key: obj.Key }),
        { expiresIn: 3600 }
      ),
    }))
  );

  return NextResponse.json(files);
}

// POST: generate a presigned upload URL
export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { filename, contentType } = await req.json();

  if (!filename) {
    return NextResponse.json({ error: "filename required" }, { status: 400 });
  }

  const key = `task-${id}/${Date.now()}-${filename}`;

  const uploadUrl = await getSignedUrl(
    s3,
    new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType }),
    { expiresIn: 300 }
  );

  return NextResponse.json({ uploadUrl, key });
}