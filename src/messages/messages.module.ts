import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MessageEntity } from './entities/message.entity.js';
import { MessagesController } from './messages.controller.js';
import { MessageService } from './messages.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([MessageEntity])],
  controllers: [MessagesController],
  providers: [MessageService],
})
export class MessagesModule {}
