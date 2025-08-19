import type { HashRepository } from "../providers/respository/hash-repository";
import type { IUserRepository, User } from "../repository/IUserRepository";

export class CreateUserService {
  private userRepository;
  private hashRepository

  constructor(userRepository: IUserRepository, hashRepository: HashRepository) {
    this.userRepository = userRepository;
    this.hashRepository = hashRepository
  }

  async execute({ password, username, email }: Pick<User, 'email' | 'password' | 'username'>) {

    const hashPassword = this.hashRepository.hashString(password);

    return await this.userRepository.create({ email, password: hashPassword, username })
  }
}