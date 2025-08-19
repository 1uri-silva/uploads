import type { IUploadRepository, Uploads } from "../repository/IUploadRepository";

export class CreateUploadService {
  private uploadRepository;

  constructor(uploadRepository: IUploadRepository) {
    this.uploadRepository = uploadRepository;
  }

  async execute({ filenamekey, userId }: Pick<Uploads, 'filenamekey' | 'userId'>) {
    return await this.uploadRepository.create({ filenamekey, userId })
  }
}