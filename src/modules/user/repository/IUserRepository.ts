import type { User } from '@prisma/client'

export type { User }
export abstract class IUserRepository {
  abstract create(data: Pick<User, 'email' | 'password' | 'username'>): Promise<User>;
  abstract findByEmail(data: Pick<User, 'email'>): Promise<User |null>;
}