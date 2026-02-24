import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './comment.entity';
import { Ticket } from '../tickets/ticket.entity';
import { User } from '../users/user.entity';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private readonly commentRepo: Repository<Comment>,

    @InjectRepository(Ticket)
    private readonly ticketRepo: Repository<Ticket>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) { }

  private formatComment(comment: Comment) {
    return {
      id: comment.id,
      comment: comment.content,
      user: comment.user
        ? {
          id: comment.user.id,
          name: comment.user.name,
          email: comment.user.email,
          role: comment.user.role
            ? {
              id: comment.user.role.id,
              name: comment.user.role.name,
            }
            : null,
        }
        : null,
      created_at: comment.created_at,
    };
  }

  async create(ticketId: number, content: string, userId: number) {
    const ticket = await this.ticketRepo.findOne({ where: { id: ticketId } });
    if (!ticket) throw new NotFoundException('Ticket not found');

    const user = await this.userRepo.findOne({
      where: { id: userId },
      relations: ['role'],
    });
    if (!user) throw new NotFoundException('User not found');

    const comment = this.commentRepo.create({ content, ticket, user });
    const saved = await this.commentRepo.save(comment);

    const full = await this.commentRepo
      .createQueryBuilder('comment')
      .leftJoinAndSelect('comment.user', 'user')
      .leftJoinAndSelect('user.role', 'role')
      .where('comment.id = :id', { id: saved.id })
      .getOne();

    if (!full) throw new NotFoundException('Comment not found after save');
    return this.formatComment(full);
  }

  async findByTicket(ticketId: number) {
    const ticket = await this.ticketRepo.findOne({ where: { id: ticketId } });
    if (!ticket) throw new NotFoundException('Ticket not found');

    const comments = await this.commentRepo
      .createQueryBuilder('comment')
      .leftJoinAndSelect('comment.user', 'user')
      .leftJoinAndSelect('user.role', 'role')
      .where('comment.ticket_id = :ticketId', { ticketId })
      .orderBy('comment.created_at', 'ASC')
      .getMany();

    return comments.map((c) => this.formatComment(c));
  }

  async update(ticketId: number, commentId: number, content?: string) {
    const comment = await this.commentRepo
      .createQueryBuilder('comment')
      .leftJoinAndSelect('comment.ticket', 'ticket')
      .leftJoinAndSelect('comment.user', 'user')
      .leftJoinAndSelect('user.role', 'role')
      .where('comment.id = :commentId', { commentId })
      .andWhere('ticket.id = :ticketId', { ticketId })
      .getOne();

    if (!comment) throw new NotFoundException('Comment not found');

    if (content !== undefined) {
      comment.content = content;
    }

    await this.commentRepo.save(comment);

    return this.formatComment(comment);
  }

  async remove(ticketId: number, commentId: number) {
    const comment = await this.commentRepo
      .createQueryBuilder('comment')
      .leftJoinAndSelect('comment.ticket', 'ticket')
      .where('comment.id = :commentId', { commentId })
      .andWhere('ticket.id = :ticketId', { ticketId })
      .getOne();

    if (!comment) throw new NotFoundException('Comment not found');

    return this.commentRepo.remove(comment);
  }
}