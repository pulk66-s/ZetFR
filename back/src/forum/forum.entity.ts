import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Forum {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column()
  name: string;

  @Column()
  description: string;
}
