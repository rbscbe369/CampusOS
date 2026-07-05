import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { CalendarEventService } from './calendarevent.service';

@Controller('api/v1/calendarevents')
export class CalendarEventController {
  constructor(private readonly service: CalendarEventService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'CalendarEvent created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'CalendarEvent retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'CalendarEvent retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'CalendarEvent updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.delete(id);
    return { success: true, message: 'CalendarEvent deleted', data, meta: {} };
  }
}
