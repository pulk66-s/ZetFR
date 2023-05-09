import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { UserFilterDto } from './dto/getUser.filter.dto';
import { CreateUserDto } from './dto/createUser.dto';
import { createHash } from 'crypto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  encryptPassword(user: User): User {
    if (user.password) {
      user.password = createHash('sha256').update(user.password).digest('hex');
    }
    return user;
  }

  comparePassword(password: string, user: User): boolean {
    const tryLogUser: User = this.encryptPassword({
      password: password,
    } as User);

    return user.password === tryLogUser.password;
  }

  async getAllUsers(): Promise<User[]> {
    return await this.userRepository.find({
      relations: ['roles'],
    });
  }

  async getUserByUuid(uuid: string): Promise<User> {
    return await this.userRepository.findOne({
      where: {
        uuid: uuid,
      },
      relations: ['roles'],
    });
  }

  async getUserByName(name: string): Promise<User> {
    return await this.userRepository.findOne({
      where: {
        name: name,
      },
      relations: ['roles'],
    });
  }

  async getUserByEmail(email: string): Promise<User> {
    return await this.userRepository.findOne({
      where: {
        email: email,
      },
      relations: ['roles'],
    });
  }

  async getUsers(filter: UserFilterDto): Promise<User[]> {
    return await this.userRepository.find({
      where: filter,
      relations: ['roles'],
    });
  }

  async createUser(user: CreateUserDto): Promise<User> {
    user = this.encryptPassword(user as User);
    return await this.userRepository.save(user);
  }

  async updateUser(filter: UserFilterDto, user: User): Promise<User[]> {
    user = this.encryptPassword(user as User);
    await this.userRepository.update(filter, user);
    return this.getUsers(filter);
  }

  async deleteUser(user: User): Promise<User> {
    return await this.userRepository.remove(user);
  }
}
