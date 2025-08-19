import type { Uploads } from "@prisma/client";

export type { Uploads }
export abstract class IFeedRepository {
  abstract find(data: Pick<Uploads, 'filenamekey' | 'userId'>): Promise<void>;
}