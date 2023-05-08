import { IsOptional, IsString, IsUUID } from 'class-validator';

export class ForumFilterDto {
  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsUUID()
  uuid: string;
}
