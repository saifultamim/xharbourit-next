import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import sharp from "sharp"; // Import sharp for image processing
import { MAX_FILE_SIZE } from "../../../../constant";

const s3Client = new S3Client({
  endpoint: process.env.DO_SPACES_URL,
  forcePathStyle: false,
  region: "sgp1",
  credentials: {
    accessKeyId: process.env.DO_ACCESS_KEY,
    secretAccessKey: process.env.DO_SECRET_KEY,
  },
});

// Helper function to upload file to S3
async function uploadFileToS3(fileBuffer, fileName) {
  const newFileName = fileName.replace(/\.(png|jpg|jpeg)$/i, ".jpg");
  const params = {
    Bucket: process.env.DO_BUCKET_KEY,
    Key: `harbourit/profile/${newFileName}`,
    Body: fileBuffer,
    ACL: "public-read",
    ContentType: "image/jpeg",
  };

  await s3Client.send(new PutObjectCommand(params));
  return newFileName;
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

    // Convert the image buffer to JPEG format
    const jpegBuffer = await sharp(fileBuffer)
      .jpeg({ quality: 90 }) // Adjust quality as needed
      .toBuffer();

    const uploadedFileName = await uploadFileToS3(jpegBuffer, file.name);

    return Response.json({ success: true, fileName: uploadedFileName });
  } catch (error) {
    console.error("Upload failed:", error);
    return Response.json({ error: "File upload failed!" }, { status: 500 });
  }
}
