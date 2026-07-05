import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UserService } from './user.service';
import { RequirePermission } from '../common/decorators/require-permission.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('api/v1/users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @RequirePermission('user.create')
  @Post()
  async create(@Body() createUserDto: any) {
    const data = await this.userService.create(createUserDto);
    return { success: true, message: 'User created successfully', data, meta: {} };
  }

  @RequirePermission('user.read')
  @Get()
  async findAll(@CurrentUser() user: any) {
    const data = await this.userService.findAll(user.institutionId);
    return { success: true, message: 'Users retrieved', data, meta: {} };
  }

  @RequirePermission('user.read')
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.userService.findOne(id);
    return { success: true, message: 'User retrieved', data, meta: {} };
  }
}
