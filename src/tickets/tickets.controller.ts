import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { TicketStatus } from './ticket.entity';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

@ApiTags('Tickets')
@ApiBearerAuth('access-token')
@Controller('tickets')
export class TicketsController {
  constructor(private ticketsService: TicketsService) {}

  @Post()
  async create(@Body() body: CreateTicketDto) {
    return this.ticketsService.create(
      body.title,
      body.description,
      body.userId,
    );
  }

  @Get()
  async findAll() {
    return this.ticketsService.findAll();
  }

  @Patch(':id/assign')
  async assign(
    @Param('id') id: number,
    @Body() body: AssignTicketDto,
  ) {
    return this.ticketsService.assign(Number(id), body.userId);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: number,
    @Body() body: UpdateStatusDto,
  ) {
    return this.ticketsService.updateStatus(
      Number(id),
      body.status,
    );
  }

  @Delete(':id')
  async delete(@Param('id') id: number) {
    return this.ticketsService.delete(Number(id));
  }
}