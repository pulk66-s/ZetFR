import { Injectable } from '@nestjs/common';
import { Forum } from './forum.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ForumFilterDto } from './dto/forumFilter.dto';
import { CreateForumDto } from './dto/createForum.dto';

@Injectable()
export class ForumService {
  constructor(
    @InjectRepository(Forum)
    private readonly forumRepository: Repository<Forum>,
  ) {}

  async getAllForums(): Promise<Forum[]> {
    return await this.forumRepository.find({
      relations: ['creator', 'chats'],
    });
  }

  async getForums(filter: ForumFilterDto): Promise<Forum[]> {
    return await this.forumRepository.find({
      where: filter,
      relations: ['creator', 'chats'],
    });
  }

  async getForumByUuid(uuid: string): Promise<Forum> {
    return await this.forumRepository.findOne({
      where: { uuid },
      relations: ['creator', 'chats'],
    });
  }

  async getForumByName(name: string): Promise<Forum> {
    return await this.forumRepository.findOne({
      where: { name },
      relations: ['creator', 'chats'],
    });
  }

  async createForum(forum: CreateForumDto): Promise<Forum> {
    return await this.forumRepository.save(forum);
  }

  async updateForum(
    filter: ForumFilterDto,
    forum: CreateForumDto,
  ): Promise<Forum[]> {
    const forums: Forum[] = await this.getForums(filter);

    await this.forumRepository.update(filter, forum);
    return forums;
  }

  async deleteForum(filter: ForumFilterDto): Promise<Forum[]> {
    return await this.forumRepository.remove(await this.getForums(filter));
  }
}
