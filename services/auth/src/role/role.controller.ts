import { Controller, Get, Post, Body } from '@nestjs/common';
import { RoleService } from './role.service';
import { RequirePermission } from '../common/decorators/require-permission.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('api/v1/roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @RequirePermission('role.create')
  @Post()
  async create(@Body() createRoleDto: any) {
    const data = await this.roleService.create(createRoleDto);
    return { success: true, message: 'Role created', data, meta: {} };
  }

  @RequirePermission('role.read')
  @Get()
  async findAll(@CurrentUser() user: any) {
    const data = await this.roleService.findAll(user.institutionId);
    return { success: true, message: 'Roles retrieved', data, meta: {} };
  }
}
