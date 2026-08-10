import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { TimetableVersionService } from './timetableversion.service';

@Controller('api/v1/timetableversions')
export class TimetableVersionController {
  constructor(private readonly service: TimetableVersionService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'TimetableVersion created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'TimetableVersion retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'TimetableVersion retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'TimetableVersion updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.delete(id);
    return { success: true, message: 'TimetableVersion deleted', data, meta: {} };
  }
}
