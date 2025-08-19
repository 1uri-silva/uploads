import type { IUploadRepository, Uploads } from "../repository/IUploadRepository";

export class DeleteFileUploadService {
  private deleteFileRepository;

  constructor(deleteFileRepository: IUploadRepository) {
    this.deleteFileRepository = deleteFileRepository;
  }

  async execute({ filenamekey, userId }: Pick<Uploads, 'filenamekey' | 'userId'>) {
    try {

      return await this.deleteFileRepository.delete({ filenamekey, userId })
    } catch (e) {
      console.log(e)
    }
  }
}