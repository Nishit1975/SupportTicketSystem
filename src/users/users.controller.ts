import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth/jwt-auth.guard';

@ApiTags('Users')
@ApiBearerAuth() 
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Create new user (MANAGER only)' })
  @ApiBody({
    schema: {
      example: {
        name: 'Admin',
        email: 'admin@test.com',
        password: '123456',
        role: 'MANAGER',
      },
    },
  })
  async create(@Body() body: any) {
    return this.usersService.create(
      body.name,
      body.email,
      body.password,
      body.role,
    );
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get all users (Protected Route)' })
  async findAll() {
    return this.usersService.findAll();
  }
}