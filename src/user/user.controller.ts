import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { LoginResponse, UserService } from './user.service.js';
import { User } from './user-entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user-dto.js';
import { LoginUserDto } from './dto/login-user-dto.js';

@Controller('user')
export class UserController {

  constructor(
    private readonly userService: UserService
  ) { }

  @Post('create')
  async createUser(@Body() user: CreateUserDto): Promise<User> {
    return this.userService.createUser(user);
  }

  @Post('login')
  async loginUser(@Body() user: LoginUserDto): Promise<LoginResponse> {
    return this.userService.loginUser(user);
  }

  @Get()
  async findAllUsers(): Promise<User[]> {
    return this.userService.findAllUsers();
  }

  @Get(':id')
  async findUserById(@Param('id') id: number): Promise<User> {
    return this.userService.findUserById(id);
  }

  @Patch(':id')
  async updateUser(
    @Param('id') id: string,
    @Body() user: UpdateUserDto
  ): Promise<User> {
    return this.userService.updateUser(Number(id), user);
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string): Promise<void> {
    return this.userService.deleteUser(Number(id));
  }
}
