import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InstitutionService } from './institution.service';

@Controller('api/v1/institutions')
export class InstitutionController {
  constructor(private readonly institutionService: InstitutionService) {}

  @Post()
  async create(@Body() createDto: any) {
    const data = await this.institutionService.create(createDto);
    return { success: true, message: 'Institution created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.institutionService.findAll();
    return { success: true, message: 'Institutions retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.institutionService.findOne(id);
    return { success: true, message: 'Institution retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDto: any) {
    const data = await this.institutionService.update(id, updateDto);
    return { success: true, message: 'Institution updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.institutionService.softDelete(id);
    return { success: true, message: 'Institution archived', data, meta: {} };
  }
}
