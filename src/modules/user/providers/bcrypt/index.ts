import { compare, hashSync } from 'bcryptjs'
import type { HashRepository } from "../respository/hash-repository"

export class BcryptHashProvider implements HashRepository {
  hashString(text: string): string {
    return hashSync(text, 8)
  }

  async hashMatch(textSimpl: string, textCompare: string): Promise<boolean> {
    return await compare(textSimpl, textCompare)
  }
}