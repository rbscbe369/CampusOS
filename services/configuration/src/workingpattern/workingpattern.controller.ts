import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { WorkingPatternService } from './workingpattern.service';

@Controller('api/v1/workingpatterns')
export class WorkingPatternController {
  constructor(private readonly service: WorkingPatternService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'WorkingPattern created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'WorkingPattern retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'WorkingPattern retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'WorkingPattern updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.delete(id);
    return { success: true, message: 'WorkingPattern deleted', data, meta: {} };
  }
}
