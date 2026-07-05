import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { SemesterService } from './semester.service';

@Controller('api/v1/semesters')
export class SemesterController {
  constructor(private readonly service: SemesterService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'Semester created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'Semester retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'Semester retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'Semester updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.softDelete(id);
    return { success: true, message: 'Semester archived', data, meta: {} };
  }
}
