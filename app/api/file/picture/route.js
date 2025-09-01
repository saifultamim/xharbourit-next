import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { MAX_FILE_SIZE } from "@/constant";

const s3Client = new S3Client({
  endpoint: process.env.DO_SPACES_URL,
  forcePathStyle: false,
  region: "sgp1",
  credentials: {
    accessKeyId: process.env.DO_ACCESS_KEY,
    secretAccessKey: process.env.DO_SECRET_KEY,
  },
});

async function uploadFileToS3(fileBuffer, fileName, mimeType) {
  const truncatedFileName = fileName.substring(0, 4);
  const fileExtension = mimeType.split("/")[1] || "jpg";
  const newFileName = `${truncatedFileName}-${Date.now()}.${fileExtension}`;

  const params = {
    Bucket: process.env.DO_BUCKET_KEY,
    Key: `support/${newFileName}`,
    Body: fileBuffer,
    ACL: "public-read",
    ContentType: mimeType,
    CacheControl: "max-age=31536000",
  };

  const command = new PutObjectCommand(params);

  try {
    const result = await s3Client.send(command);
    return newFileName;
  } catch (error) {
    console.error("S3 Upload error:", error);
    throw error;
  }
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("image");

    if (!file) {
      return Response.json({ error: "File is required!" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return Response.json(
        { error: "File size should be less than 2MB!" },
        { status: 400 }
      );
    }

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const fileName = await uploadFileToS3(fileBuffer, file.name, file.type);
    const imageUrl = `${process.env.DO_SPACES_CDN_URL}/support/${fileName}`;


    return Response.json({ success: true, imageUrl });
  } catch (error) {
    console.error("File upload error:", error);
    return Response.json({ error: "File upload failed!" }, { status: 500 });
  }
}
