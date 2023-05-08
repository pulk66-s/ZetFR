import { IsOptional, IsString, IsUUID } from 'class-validator';
import { User } from 'src/user/user.entity';

export class ForumFilterDto {
  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsUUID()
  uuid: string;

  @IsOptional()
  creator: User;
}
