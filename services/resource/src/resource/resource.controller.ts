import { Controller, Get, Post, Body, Param, Query, Patch } from '@nestjs/common';
import { ResourceService } from './resource.service';

@Controller('api/v1/operations')
export class ResourceController {
  constructor(private readonly service: ResourceService) {}

  @Get('inventory')
  async getInventory(@Query('institutionId') institutionId: string) {
    const data = await this.service.getInventory(institutionId || 'inst-123');
    return { success: true, data };
  }

  @Get('inventory/alerts')
  async getAlerts(@Query('institutionId') institutionId: string) {
    const data = await this.service.getLowStockAlerts(institutionId || 'inst-123');
    return { success: true, data };
  }

  @Get('assets')
  async getAssets(@Query('institutionId') institutionId: string) {
    const data = await this.service.getAssets(institutionId || 'inst-123');
    return { success: true, data };
  }

  @Get('procurement/po')
  async getPOs(@Query('institutionId') institutionId: string) {
    const data = await this.service.getPurchaseOrders(institutionId || 'inst-123');
    return { success: true, data };
  }

  @Post('procurement/po')
  async createPO(@Body() dto: any) {
    const data = await this.service.createPurchaseOrder(dto);
    return { success: true, data };
  }

  @Patch('procurement/po/:id/deliver')
  async markDelivered(@Param('id') id: string) {
    const data = await this.service.markPODelivered(id);
    return { success: true, data };
  }
}
