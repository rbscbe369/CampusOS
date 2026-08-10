import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { TimetableService } from './timetable.service';

@Controller('api/v1/timetables')
export class TimetableController {
  constructor(private readonly service: TimetableService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'Timetable created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'Timetable retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'Timetable retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'Timetable updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.delete(id);
    return { success: true, message: 'Timetable deleted', data, meta: {} };
  }

  @Get('versions/:versionId/slots')
  async getSlots(@Param('versionId') versionId: string) {
    const data = await this.service.getSlots(versionId);
    return { success: true, data };
  }

  @Post('slots')
  async createSlot(@Body() dto: any) {
    const data = await this.service.createSlot(dto);
    return { success: true, data };
  }
}
