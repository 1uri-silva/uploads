import { basename, extname } from "node:path";
import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3"
import { uid } from "@shared/lib/util";
import { enviroments } from "@shared/lib/validate-envs";
import type { ReturnFileUploded, StorageRepository, UploadFileStream } from "../../repository/storage-repository";

export class R2StorageProvider implements StorageRepository {
  private r2Client: S3Client

  constructor() {
    this.r2Client = new S3Client({
      region: 'auto',
      endpoint: `https://${enviroments.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: enviroments.CLOUDFLARE_ACCESS_KEY,
        secretAccessKey: enviroments.CLOUDFLARE_SECRET_KEY,
      }
    })
  }

  private sanitizeFileName(filename: string) {
    const ext = extname(filename)
    const baseName = basename(filename, ext)
    const sanitizedBaseName = baseName.replace(/[^a-zA-Z0-9]/g, '')
    const filenamekey = uid()


    return sanitizedBaseName.concat(`-${filenamekey}`)
  }


  async uploadFileStream({ contentType, path, stream }: UploadFileStream): Promise<ReturnFileUploded> {
    const filenamekey = this.sanitizeFileName(path)

    await this.r2Client.send(
      new PutObjectCommand({
        Body: stream,
        Key: filenamekey,
        ContentType: contentType,
        Bucket: enviroments.CLOUDFLARE_BUCKET,
      }),
    );

    return {
      filenamekey,
      url: new URL(filenamekey, enviroments.CLOUDFLARE_PUBLIC_URL).toString()
    }
  }

  async deleteFileStream(filename_id: string): Promise<void> {
    await this.r2Client.send(
      new DeleteObjectCommand({
        Key: filename_id,
        Bucket: enviroments.CLOUDFLARE_BUCKET,
      })
    )

    return;
  }

}