import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { FloorService } from './floor.service';

@Controller('api/v1/floors')
export class FloorController {
  constructor(private readonly service: FloorService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'Floor created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'Floor retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'Floor retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'Floor updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.softDelete(id);
    return { success: true, message: 'Floor archived', data, meta: {} };
  }
}
