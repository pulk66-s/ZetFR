import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { UserFilterDto } from './dto/getUser.filter.dto';
import { CreateUserDto } from './dto/createUser.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async getAllUsers(): Promise<User[]> {
    return await this.userRepository.find();
  }

  async getUserByUuid(uuid: string): Promise<User> {
    return await this.userRepository.findOne({
      where: {
        uuid: uuid,
      },
    });
  }

  async getUserByName(name: string): Promise<User> {
    return await this.userRepository.findOne({
      where: {
        name: name,
      },
    });
  }

  async getUsers(filter: UserFilterDto): Promise<User[]> {
    return await this.userRepository.find({
      where: filter,
    });
  }

  async createUser(user: CreateUserDto): Promise<User> {
    return await this.userRepository.save(user);
  }

  async updateUser(filter: UserFilterDto, user: User): Promise<User[]> {
    await this.userRepository.update(filter, user);
    return this.getUsers(filter);
  }

  async deleteUser(user: User): Promise<User> {
    return await this.userRepository.remove(user);
  }
}
