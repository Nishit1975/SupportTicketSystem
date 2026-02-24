import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket, TicketStatus } from './ticket.entity';
import { User } from '../users/user.entity';

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private ticketRepo: Repository<Ticket>,

    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(title: string, description: string, userId: number) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const ticket = this.ticketRepo.create({
      title,
      description,
      createdBy: user,
      status: TicketStatus.OPEN,
    });

    return await this.ticketRepo.save(ticket);
  }

  async findAll() {
    return await this.ticketRepo.find({
      relations: ['createdBy', 'assignedTo'],
    });
  }

  async assign(ticketId: number, userId: number) {
    const ticket = await this.ticketRepo.findOne({
      where: { id: ticketId },
      relations: ['assignedTo'],
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    const user = await this.userRepo.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    ticket.assignedTo = user;

    return await this.ticketRepo.save(ticket);
  }

  async updateStatus(ticketId: number, status: TicketStatus) {
    const ticket = await this.ticketRepo.findOne({
      where: { id: ticketId },
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    ticket.status = status;

    return await this.ticketRepo.save(ticket);
  }

  async delete(ticketId: number) {
    const ticket = await this.ticketRepo.findOne({
      where: { id: ticketId },
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    return await this.ticketRepo.remove(ticket);
  }
}