import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MessageEntity } from './entities/message.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class MessageService {
  constructor(
    @InjectRepository(MessageEntity)
    private messageRepository: Repository<MessageEntity>,
  ) {}

  async create(text: string) {
    const newMsg = this.messageRepository.create({
      message: text,
    });

    return await this.messageRepository.save(newMsg);
  }

  async findAll() {
    return await this.messageRepository.find();
  }

  async count() {
    return await this.messageRepository.count();
  }

  async findOne(id: number) {
    return await this.messageRepository.find({
      where: {
        id: id,
      },
    });
  }

  async delete(id: number) {
    return await this.messageRepository.delete(id);
  }

  async update(id: number, newMsg: string) {
    await this.messageRepository.update(id, {
      message: newMsg,
    });
  }
}
