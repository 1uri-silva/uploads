import type { Uploads } from "@prisma/client";

export type { Uploads }
export abstract class IUploadRepository {
  abstract delete(data: Pick<Uploads, 'filenamekey' | 'userId'>): Promise<void>;
  abstract create(data: Pick<Uploads, 'filenamekey' | 'userId'>): Promise<Uploads>;
}