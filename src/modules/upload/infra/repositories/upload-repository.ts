import { prisma } from "@shared/database"
import type { IUploadRepository, Uploads } from "../../repository/IUploadRepository"

class UploadRepository implements IUploadRepository {
  private prismaORM;

  constructor() {
    this.prismaORM = prisma;
  }

  async create(data: Pick<Uploads, "filenamekey" | "userId">): Promise<Uploads> {
    const queryRow = await this.prismaORM.uploads.create({ data });

    return queryRow;
  }


  async delete({ filenamekey, userId }: Pick<Uploads, "filenamekey" | 'userId'>): Promise<void> {

    await this.prismaORM.uploads.delete({
      where: {
        filenamekey,
        AND: {
          userId: { equals: userId }
        }
      }
    });

    return;
  }
}

export const uploadRepository = new UploadRepository();