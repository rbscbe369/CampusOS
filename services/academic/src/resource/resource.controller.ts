import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ResourceService } from './resource.service';

@Controller('api/v1/resources')
export class ResourceController {
  constructor(private readonly service: ResourceService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'Resource created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'Resource retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'Resource retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'Resource updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.delete(id);
    return { success: true, message: 'Resource deleted', data, meta: {} };
  }
}
