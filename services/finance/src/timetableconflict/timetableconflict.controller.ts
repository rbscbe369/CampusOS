import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { TimetableConflictService } from './timetableconflict.service';

@Controller('api/v1/timetableconflicts')
export class TimetableConflictController {
  constructor(private readonly service: TimetableConflictService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'TimetableConflict created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'TimetableConflict retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'TimetableConflict retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'TimetableConflict updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.delete(id);
    return { success: true, message: 'TimetableConflict deleted', data, meta: {} };
  }
}
