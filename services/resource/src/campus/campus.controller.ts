import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { CampusService } from './campus.service';

@Controller('api/v1/campus-services')
export class CampusController {
  constructor(private readonly service: CampusService) {}

  @Get('transport/vehicles')
  async getVehicles() {
    const data = await this.service.getVehicles();
    return { success: true, data };
  }

  @Get('transport/routes')
  async getRoutes(@Query('institutionId') institutionId: string) {
    const data = await this.service.getRoutes(institutionId || 'inst-123');
    return { success: true, data };
  }

  @Get('visitors')
  async getVisitors() {
    const data = await this.service.getGatePasses();
    return { success: true, data };
  }

  @Post('visitors')
  async issueGatePass(@Body() dto: any) {
    const data = await this.service.issueGatePass(dto);
    return { success: true, data };
  }

  @Get('medical/records')
  async getMedicalRecords(@Query('institutionId') institutionId: string) {
    const data = await this.service.getMedicalRecords(institutionId || 'inst-123');
    return { success: true, data };
  }

  @Post('medical/records')
  async addMedicalRecord(@Body() dto: any) {
    const data = await this.service.addMedicalRecord(dto);
    return { success: true, data };
  }
}
