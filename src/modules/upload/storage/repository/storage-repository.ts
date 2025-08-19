export interface UploadFileStream {
  path: string;
  stream: Buffer<ArrayBufferLike>;
  contentType: string;
}

export interface ReturnFileUploded {
  url: string
  filenamekey: string;
}

export abstract class StorageRepository {
  abstract deleteFileStream(filename_id: string): Promise<void>;
  abstract uploadFileStream(fileStream: UploadFileStream): Promise<ReturnFileUploded>;
}