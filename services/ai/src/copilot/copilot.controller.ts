import { Controller, Get, Post, Body, Query, Param } from '@nestjs/common';
import { CopilotService } from './copilot.service';

@Controller('api/v1/ai')
export class CopilotController {
  constructor(private readonly service: CopilotService) {}

  @Post('knowledge')
  async ingestKnowledge(@Body() dto: any) {
    const data = await this.service.ingestKnowledge(dto);
    return { success: true, data };
  }

  @Get('knowledge')
  async getKnowledgeBase(@Query('institutionId') institutionId: string) {
    const data = await this.service.getKnowledgeBase(institutionId || 'inst-123');
    return { success: true, data };
  }

  @Post('chat')
  async chat(@Body() dto: { conversationId?: string, message: string, userId: string }) {
    const data = await this.service.chat(dto.conversationId || null, dto.message, dto.userId);
    return { success: true, data };
  }

  @Post('generate-lesson')
  async generateLesson(@Body() dto: { subjectId: string, facultyId: string, topicName: string, bloomLevel: string }) {
    const data = await this.service.generateLessonPlan(dto.subjectId, dto.facultyId, dto.topicName, dto.bloomLevel);
    return { success: true, data };
  }
}
