import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { UserFilterDto } from './dto/getUser.filter.dto';
import { UpdateUserDto } from './dto/updateUser.dto';
import { CreateUserDto } from './dto/createUser.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('/')
  async getUser(@Body() filter: UserFilterDto): Promise<User[]> {
    return await this.userService.getUsers(filter);
  }

  @Get('/:uuid')
  async getUserByUuid(@Param('uuid') uuid: string): Promise<User> {
    return await this.userService.getUserByUuid(uuid);
  }

  @Get('/name/:name')
  async getUserByName(@Param('name') name: string): Promise<User> {
    return await this.userService.getUserByName(name);
  }

  @Post('/')
  async createUser(@Body() user: CreateUserDto): Promise<User> {
    return await this.userService.createUser(user);
  }

  @Put('/')
  async updateUser(@Body() body: UpdateUserDto): Promise<User[]> {
    const filter: UserFilterDto = body.filter;
    const user: User = body.user;

    return await this.userService.updateUser(filter, user);
  }

  @Delete('/')
  async deleteUser(@Body() filter: UserFilterDto): Promise<User> {
    const users: User[] = await this.getUser(filter);

    if (users.length === 0) {
      throw new Error('User not found');
    }

    const user: User = users[0];

    return await this.userService.deleteUser(user);
  }
}
