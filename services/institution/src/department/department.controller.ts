import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { DepartmentService } from './department.service';

@Controller('api/v1/departments')
export class DepartmentController {
  constructor(private readonly service: DepartmentService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'Department created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'Department retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'Department retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'Department updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.softDelete(id);
    return { success: true, message: 'Department archived', data, meta: {} };
  }
}
