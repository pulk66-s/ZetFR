import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { Chat } from './chat.entity';
import { ChatFilterDto } from './dto/chatFilter.dto';
import { UpdateChatDto } from './dto/updateChat.dto';
import { CreateChatDto } from './dto/createChat.dto';
import { EditChatDto } from './dto/editChat.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get()
  async getAllChats(@Body() filter: ChatFilterDto): Promise<Chat[]> {
    return await this.chatService.getChats(filter);
  }

  @Get('/:uuid')
  async getChatByUuid(@Param('uuid') uuid: string): Promise<Chat> {
    return await this.chatService.getChatByUuid(uuid);
  }

  @Post()
  async createChat(@Body() chat: CreateChatDto): Promise<Chat> {
    return await this.chatService.createChat(chat);
  }

  @Put()
  async updateChat(@Body() body: UpdateChatDto): Promise<Chat[]> {
    return await this.chatService.updateChat(body.filter, body.chat);
  }

  @Delete()
  async deleteChat(@Body() filter: ChatFilterDto): Promise<Chat[]> {
    return await this.chatService.deleteChat(filter);
  }

  @Post('/edit')
  async editChat(@Body() body: EditChatDto): Promise<Chat> {
    return await this.chatService.editChat(body.uuid, body.content);
  }
}
