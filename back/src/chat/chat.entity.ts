import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinTable,
} from 'typeorm';
import { User } from '../user/user.entity';
import { Forum } from 'src/forum/forum.entity';

@Entity()
export class Chat {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column()
  content: string;

  @ManyToOne(() => User, (user) => user.chats)
  @JoinTable()
  creator: User;

  @ManyToOne(() => Forum, (forum) => forum.chats)
  @JoinTable()
  forum: User;
}
