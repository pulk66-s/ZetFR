import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinTable,
} from 'typeorm';
import { User } from '../user/user.entity';
import { Chat } from 'src/chat/chat.entity';

@Entity()
export class Forum {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column()
  name: string;

  @Column()
  description: string;

  @ManyToOne(() => User, (user) => user.forums)
  @JoinTable()
  creator: User;

  @OneToMany(() => Chat, (chat) => chat.forum)
  @JoinTable()
  chats: Chat[];
}
