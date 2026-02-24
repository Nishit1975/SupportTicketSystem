import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class AssignTicketDto {
  @ApiProperty({ example: 2 })
  @IsNumber()
  userId: number;
}