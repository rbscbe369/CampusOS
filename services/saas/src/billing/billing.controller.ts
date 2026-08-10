import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { BillingService } from './billing.service';

@Controller('api/v1/saas')
export class BillingController {
  constructor(private readonly service: BillingService) {}

  @Get('metrics')
  async getGlobalMetrics() {
    const data = await this.service.getGlobalMetrics();
    return { success: true, data };
  }

  @Get('tenants')
  async getAllTenants() {
    const data = await this.service.getAllTenants();
    return { success: true, data };
  }

  @Post('provision')
  async provisionTenant(@Body() dto: { name: string, email: string, planName: string }) {
    const data = await this.service.provisionTenant(dto);
    return { success: true, data };
  }

  @Post('charge/:institutionId')
  async chargeSubscription(@Param('institutionId') id: string) {
    const data = await this.service.chargeSubscription(id);
    return { success: true, data };
  }
}
