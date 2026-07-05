import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { AcademicYearService } from './academicyear.service';

@Controller('api/v1/academicyears')
export class AcademicYearController {
  constructor(private readonly service: AcademicYearService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'AcademicYear created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'AcademicYear retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'AcademicYear retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'AcademicYear updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.softDelete(id);
    return { success: true, message: 'AcademicYear archived', data, meta: {} };
  }
}
