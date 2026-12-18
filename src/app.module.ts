import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MessagesModule } from './messages/messages.module.js';
import { MessageEntity } from './messages/entities/message.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'messages.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }),
    MessagesModule,
    TypeOrmModule.forFeature([MessagesModule]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
