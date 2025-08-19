import { prisma } from '@shared/database';
import type { IUserRepository, User } from "../../repository/IUserRepository";

class UserRepository implements IUserRepository {
  private prismaORM

  constructor() {
    this.prismaORM = prisma
  }

  async create(data: Pick<User, 'email' | 'password' | 'username'>): Promise<User> {
    const queryRow = await this.prismaORM.user.create({
      data: {
        ...data
      }
    })

    return queryRow
  }

  async findByEmail({ email }: Pick<User, "email">): Promise<User | null> {
    const queryRow = await this.prismaORM.user.findUnique({
      where: {
        email
      }
    });

    return queryRow
  }
}

export const userRepository = new UserRepository();