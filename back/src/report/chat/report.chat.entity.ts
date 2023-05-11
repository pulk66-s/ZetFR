import { Chat } from 'src/chat/chat.entity';
import { User } from 'src/user/user.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';

@Entity()
export class ReportChat {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column()
  content: string;

  @ManyToOne(() => User, (user) => user.reportsChat)
  creator: User;

  @ManyToOne(() => Chat, (chat) => chat.reports)
  chat: Chat;

  @Column({
    default: false,
  })
  archived: boolean;
}
