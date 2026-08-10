import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ExpenseService {
  private prisma = new PrismaClient();

  // Vendors
  async getVendors(institutionId: string) {
    return this.prisma.financeVendor.findMany({
      where: { institutionId, status: 'ACTIVE' },
    });
  }

  async createVendor(data: any) {
    return this.prisma.financeVendor.create({ data });
  }

  // Expense Categories
  async getCategories(institutionId: string) {
    return this.prisma.expenseCategory.findMany({
      where: { institutionId },
    });
  }

  async createCategory(data: any) {
    return this.prisma.expenseCategory.create({ data });
  }

  // Expenses
  async getExpenses(institutionId: string) {
    return this.prisma.expense.findMany({
      where: { institutionId },
      include: {
        vendor: true,
        category: true,
        transactions: true,
      },
      orderBy: { issueDate: 'desc' }
    });
  }

  async createExpense(data: any) {
    const { institutionId, vendorId, categoryId, invoiceNumber, amount, taxAmount, dueDate, description } = data;
    
    const totalAmount = parseFloat(amount) + parseFloat(taxAmount || 0);

    return this.prisma.expense.create({
      data: {
        institutionId,
        vendorId,
        categoryId,
        invoiceNumber,
        amount: parseFloat(amount),
        taxAmount: parseFloat(taxAmount || 0),
        totalAmount,
        dueDate: new Date(dueDate),
        description,
        status: 'PENDING',
      }
    });
  }

  // Process Expense Payment
  async processExpensePayment(data: any) {
    const { expenseId, amount, paymentMethod, transactionId, voucherNumber, voucherUrl } = data;

    const expense = await this.prisma.expense.findUnique({
      where: { id: expenseId },
      include: { transactions: true }
    });

    if (!expense) throw new NotFoundException('Expense not found');

    const amountPaidSoFar = expense.transactions.reduce((sum, tx) => sum + tx.amount, 0);
    const newAmountPaid = amountPaidSoFar + parseFloat(amount);

    let status = 'PENDING';
    if (newAmountPaid >= expense.totalAmount) {
      status = 'PAID';
    } else if (newAmountPaid > 0) {
      status = 'PARTIAL';
    }

    // Wrap in transaction to ensure consistency
    return this.prisma.$transaction(async (prisma) => {
      const payment = await prisma.expenseTransaction.create({
        data: {
          expenseId,
          amount: parseFloat(amount),
          paymentMethod,
          transactionId,
          voucherNumber,
          voucherUrl,
          status: 'SUCCESS'
        }
      });

      await prisma.expense.update({
        where: { id: expenseId },
        data: { status }
      });

      return payment;
    });
  }
}
