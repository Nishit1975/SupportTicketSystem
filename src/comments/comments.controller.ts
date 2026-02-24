import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@ApiTags('Comments')
@Controller('tickets')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) { }

  @Post(':ticketId/comments')
  create(
    @Param('ticketId') ticketId: number,
    @Body() dto: CreateCommentDto,
  ) {
    return this.commentsService.create(
      Number(ticketId),
      dto.content,
      dto.userId,
    );
  }

  @Get(':ticketId/comments')
  findByTicket(@Param('ticketId') ticketId: number) {
    return this.commentsService.findByTicket(Number(ticketId));
  }

  @Patch(':ticketId/comments/:commentId')
  update(
    @Param('ticketId') ticketId: number,
    @Param('commentId') commentId: number,
    @Body() dto: UpdateCommentDto,
  ) {
    return this.commentsService.update(
      Number(ticketId),
      Number(commentId),
      dto.content,
    );
  }

  @Delete(':ticketId/comments/:commentId')
  remove(
    @Param('ticketId') ticketId: number,
    @Param('commentId') commentId: number,
  ) {
    return this.commentsService.remove(
      Number(ticketId),
      Number(commentId),
    );
  }
}