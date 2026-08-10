import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ExpenseService } from './expense.service';

@Controller('api/v1/finance/expenses')
export class ExpenseController {
  constructor(private readonly service: ExpenseService) {}

  // VENDORS
  @Get('vendors')
  async getVendors(@Query('institutionId') institutionId: string) {
    const data = await this.service.getVendors(institutionId);
    return { success: true, data };
  }

  @Post('vendors')
  async createVendor(@Body() dto: any) {
    const data = await this.service.createVendor(dto);
    return { success: true, data };
  }

  // CATEGORIES
  @Get('categories')
  async getCategories(@Query('institutionId') institutionId: string) {
    const data = await this.service.getCategories(institutionId);
    return { success: true, data };
  }

  @Post('categories')
  async createCategory(@Body() dto: any) {
    const data = await this.service.createCategory(dto);
    return { success: true, data };
  }

  // EXPENSES
  @Get()
  async getExpenses(@Query('institutionId') institutionId: string) {
    const data = await this.service.getExpenses(institutionId);
    return { success: true, data };
  }

  @Post()
  async createExpense(@Body() dto: any) {
    const data = await this.service.createExpense(dto);
    return { success: true, data };
  }

  @Post('pay')
  async processExpensePayment(@Body() dto: any) {
    const data = await this.service.processExpensePayment(dto);
    return { success: true, data };
  }
}
