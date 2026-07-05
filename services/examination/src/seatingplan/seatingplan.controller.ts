import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { SeatingPlanService } from './seatingplan.service';

@Controller('api/v1/seatingplans')
export class SeatingPlanController {
  constructor(private readonly service: SeatingPlanService) {}

  @Post() async create(@Body() dto: any) { return await this.service.create(dto); }
  @Get() async findAll() { return await this.service.findAll(); }
  @Get(':id') async findOne(@Param('id') id: string) { return await this.service.findOne(id); }
  @Patch(':id') async update(@Param('id') id: string, @Body() dto: any) { return await this.service.update(id, dto); }
  @Delete(':id') async remove(@Param('id') id: string) { return await this.service.delete(id); }
}
