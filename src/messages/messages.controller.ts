import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { MessageService } from './messages.service.js';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messageService: MessageService) {}

  @Post()
  create(@Body('text') text: string) {
    return this.messageService.create(text);
  }

  @Get()
  findAll() {
    return this.messageService.findAll();
  }

  @Get('count')
  countAll() {
    return this.messageService.count();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.messageService.findOne(id);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.messageService.delete(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body('text') text: string) {
    return this.messageService.update(id, text);
  }
}
