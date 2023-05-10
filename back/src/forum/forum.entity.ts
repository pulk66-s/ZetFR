import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { User } from '../user/user.entity';
import { Chat } from 'src/chat/chat.entity';
import { Tag } from 'src/tag/tag.entity';

@Entity()
export class Forum {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column()
  name: string;

  @Column()
  description: string;

  @ManyToOne(() => User, (user) => user.forums, {
    nullable: false,
  })
  @JoinTable()
  creator: User;

  @OneToMany(() => Chat, (chat) => chat.forum)
  @JoinTable()
  chats: Chat[];

  @ManyToMany(() => Tag, (tag) => tag.forums)
  @JoinTable()
  tags: Tag[];
}
