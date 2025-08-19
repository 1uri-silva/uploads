import { ErrorREST, Errors } from "src/shared/errors/error";
import type { HashRepository } from "../providers/respository/hash-repository";
import type { IUserRepository, User } from "../repository/IUserRepository";

export class AuthenticateUserService {
  private userRepository;
  private hashRepository

  constructor(userRepository: IUserRepository, hashRepository: HashRepository) {
    this.userRepository = userRepository;
    this.hashRepository = hashRepository
  }

  async execute({ email, password }: Pick<User, 'email' | 'password'>) {
    const user = await this.userRepository.findByEmail({ email })

    if (!user) {
      throw new ErrorREST(Errors.BadRequest, "email or password doe's not match")
    }

    const hashMatch = await this.hashRepository.hashMatch(password, user.password)

    if (!hashMatch) {
      throw new ErrorREST(Errors.BadRequest, "email or password doe's not match")
    }

    return { user }
  }
}