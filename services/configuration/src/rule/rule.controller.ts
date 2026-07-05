import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { RuleService } from './rule.service';

@Controller('api/v1/rules')
export class RuleController {
  constructor(private readonly service: RuleService) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: 'Rule created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: 'Rule retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: 'Rule retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: 'Rule updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.delete(id);
    return { success: true, message: 'Rule deleted', data, meta: {} };
  }
}
