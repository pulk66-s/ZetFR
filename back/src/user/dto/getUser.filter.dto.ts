import { IsEmail, IsOptional, IsString, IsUUID } from 'class-validator';

export class UserFilterDto {
  @IsOptional()
  @IsUUID()
  uuid: string;

  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsEmail()
  email: string;
}
