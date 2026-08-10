import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ExaminationService } from './examination.service';

@Controller('api/v1/examinations')
export class ExaminationController {
  constructor(private readonly service: ExaminationService) {}

  @Post() async create(@Body() dto: any) { return { success: true, data: await this.service.create(dto) }; }
  
  @Get() async findAll() { return { success: true, data: await this.service.findAll() }; }
  
  @Get(':id') async findOne(@Param('id') id: string) { return { success: true, data: await this.service.findOne(id) }; }
  
  @Patch(':id') async update(@Param('id') id: string, @Body() dto: any) { return { success: true, data: await this.service.update(id, dto) }; }
  
  @Delete(':id') async remove(@Param('id') id: string) { return { success: true, data: await this.service.delete(id) }; }

  @Get('versions/:versionId/sessions')
  async getSessions(@Param('versionId') versionId: string) {
    const data = await this.service.getSessions(versionId);
    return { success: true, data };
  }

  @Post('sessions')
  async createSession(@Body() dto: any) {
    const data = await this.service.createSession(dto);
    return { success: true, data };
  }
}
