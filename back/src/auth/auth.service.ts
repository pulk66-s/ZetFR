import { Injectable } from '@nestjs/common';
import { JWTService } from 'src/jwt/jwt.service';
import { User } from 'src/user/user.entity';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UserService,
    private jwtService: JWTService,
  ) {}

  async createToken(user: User) {
    return await this.jwtService.sign(user);
  }

  async logIn(email: string, password: string): Promise<any> {
    const user: User = await this.usersService.getUserByEmail(email);

    if (user) {
      if (this.usersService.comparePassword(password, user)) {
        const data = { ...user, password: undefined };

        console.log('data', data);
        return {
          message: 'User logged in successfully',
          token: await this.createToken(data),
        };
      }
      return {
        message: 'Password does not match',
      };
    }
    return {
      message: 'User not found',
    };
  }
}
