import { User } from 'src/user/user.entity';

export class CreateForumDto {
  name: string;
  description: string;
  creator: User;
}
