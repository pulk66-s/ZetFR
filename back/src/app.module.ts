import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { User } from './user/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoleModule } from './role/role.module';
import { Role } from './role/role.entity';
import { ForumModule } from './forum/forum.module';
import { Forum } from './forum/forum.entity';
import { ChatModule } from './chat/chat.module';
import { Chat } from './chat/chat.entity';
import { TagModule } from './tag/tag.module';
import { Tag } from './tag/tag.entity';
import { AuthModule } from './auth/auth.module';
import { JWTModule } from './jwt/jwt.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mariadb',
      host: 'mariaDB',
      port: 3306,
      username: 'root',
      password: '123456',
      database: 'ZetFR',
      entities: [User, Role, Forum, Chat, Tag],
      synchronize: true,
    }),
    UserModule,
    RoleModule,
    ForumModule,
    ChatModule,
    TagModule,
    AuthModule,
    JWTModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
