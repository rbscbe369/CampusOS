import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { BuilderService } from './builder.service';

@Controller('api/v1/developer')
export class BuilderController {
  constructor(private readonly service: BuilderService) {}

  @Get('apps')
  async getApps() {
    const data = await this.service.getApps();
    return { success: true, data };
  }

  @Post('deploy')
  async deployApp(@Body() dto: { name: string, slug: string, fields: any[] }) {
    const data = await this.service.deployApp(dto);
    return { success: true, data };
  }

  @Post('records/:modelId')
  async insertRecord(@Param('modelId') modelId: string, @Body() payload: any) {
    const data = await this.service.insertRecord(modelId, payload);
    return { success: true, data };
  }
}
