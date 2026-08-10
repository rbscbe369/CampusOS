import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { TimetableSlotService } from './timetableslot.service';

@Controller('api/v1/timetableslots')
export class TimetableSlotController {
  constructor(private readonly service: TimetableSlotService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'TimetableSlot created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'TimetableSlot retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'TimetableSlot retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'TimetableSlot updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.delete(id);
    return { success: true, message: 'TimetableSlot deleted', data, meta: {} };
  }
}
