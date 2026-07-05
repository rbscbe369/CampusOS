import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { BuildingService } from './building.service';

@Controller('api/v1/buildings')
export class BuildingController {
  constructor(private readonly service: BuildingService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'Building created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'Building retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'Building retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'Building updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.softDelete(id);
    return { success: true, message: 'Building archived', data, meta: {} };
  }
}
