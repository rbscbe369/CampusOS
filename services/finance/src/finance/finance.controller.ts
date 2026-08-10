import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { FinanceService } from './finance.service';

@Controller('api/v1/finance')
export class FinanceController {
  constructor(private readonly service: FinanceService) {}

  @Get('invoices')
  async getInvoices() {
    const data = await this.service.getInvoices();
    return { success: true, data };
  }

  @Post('invoices')
  async createInvoice(@Body() dto: any) {
    const data = await this.service.createInvoice(dto);
    return { success: true, data };
  }

  @Post('payments')
  async processPayment(@Body() dto: any) {
    const data = await this.service.processPayment(dto);
    return { success: true, data };
  }
}
