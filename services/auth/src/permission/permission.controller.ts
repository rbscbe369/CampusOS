import { Controller, Get } from '@nestjs/common';
import { PermissionService } from './permission.service';
import { RequirePermission } from '../common/decorators/require-permission.decorator';

@Controller('api/v1/permissions')
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @RequirePermission('permission.read')
  @Get()
  async findAll() {
    const data = await this.permissionService.findAll();
    return { success: true, message: 'Permissions retrieved', data, meta: {} };
  }
}
