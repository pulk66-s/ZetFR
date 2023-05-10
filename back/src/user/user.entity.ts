import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  OneToMany,
  JoinTable,
} from 'typeorm';
import { Role } from '../role/role.entity';
import { Forum } from 'src/forum/forum.entity';
import { Chat } from 'src/chat/chat.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({
    unique: true,
  })
  name: string;

  @Column()
  password: string;

  @Column({
    unique: true,
  })
  email: string;

  @ManyToMany(() => Role, (role) => role.users, {
    cascade: true,
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinTable()
  roles: Role[];

  @OneToMany(() => Forum, (forum) => forum.creator)
  @JoinTable()
  forums: Forum[];

  @OneToMany(() => Chat, (chat) => chat.creator)
  @JoinTable()
  chats: Chat[];

  @Column({
    default: false,
  })
  archived: boolean;
}
