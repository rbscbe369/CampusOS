import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { InvigilatorAllocationService } from './invigilatorallocation.service';

@Controller('api/v1/invigilatorallocations')
export class InvigilatorAllocationController {
  constructor(private readonly service: InvigilatorAllocationService) {}

  @Post() async create(@Body() dto: any) { return await this.service.create(dto); }
  @Get() async findAll() { return await this.service.findAll(); }
  @Get(':id') async findOne(@Param('id') id: string) { return await this.service.findOne(id); }
  @Patch(':id') async update(@Param('id') id: string, @Body() dto: any) { return await this.service.update(id, dto); }
  @Delete(':id') async remove(@Param('id') id: string) { return await this.service.delete(id); }
}
