import { Controller, Post, Param } from '@nestjs/common';
import { ExamService } from './exam.service';

@Controller('api/v1/exams')
export class ExamController {
  constructor(private readonly service: ExamService) {}

  @Post(':id/seating/optimize')
  async optimizeSeating(@Param('id') id: string) {
    const data = await this.service.optimizeSeating(id);
    return { success: true, data };
  }

  @Post(':id/hall-tickets/generate')
  async generateHallTickets(@Param('id') id: string) {
    const data = await this.service.generateHallTickets(id);
    return { success: true, data };
  }
}
