import { Controller, Get, Post, Body, Param, Query, Delete } from '@nestjs/common';
import { FacultyService } from './faculty.service';

@Controller('api/v1/faculty')
export class FacultyController {
  constructor(private readonly service: FacultyService) {}

  @Get()
  async getFaculty(@Query('institutionId') institutionId: string) {
    const data = await this.service.getAllFaculty(institutionId || 'inst-123');
    return { success: true, data };
  }

  @Post()
  async createFaculty(@Body() dto: any) {
    const data = await this.service.createFaculty(dto);
    return { success: true, data };
  }

  @Post(':id/constraints')
  async updateConstraints(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.updateConstraints(id, dto);
    return { success: true, data };
  }

  @Post(':id/subjects')
  async assignSubject(@Param('id') id: string, @Body() dto: { subjectId: string }) {
    const data = await this.service.assignSubject(id, dto.subjectId);
    return { success: true, data };
  }

  @Delete('subjects/mapping/:mappingId')
  async removeSubject(@Param('mappingId') mappingId: string) {
    const data = await this.service.removeSubject(mappingId);
    return { success: true, data };
  }

  @Post(':id/suggest-substitute')
  async suggestSubstitute(@Param('id') id: string, @Body() data: any) {
    const suggestions = await this.service.getSubstituteSuggestions(id, data.date);
    return { success: true, data: suggestions };
  }
}
