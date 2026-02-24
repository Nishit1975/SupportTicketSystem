import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TicketsModule } from './tickets/tickets.module';
import { CommentsModule } from './comments/comments.module';

import { User } from './users/user.entity';
import { Role } from './roles/role.entity';
import { Ticket } from './tickets/ticket.entity';
import { Comment } from './comments/comment.entity'; 

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [User, Role, Ticket, Comment], 
      synchronize: true,
    }),

    AuthModule,
    UsersModule,
    TicketsModule,
    CommentsModule,
  ],
})
export class AppModule {}