import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class FinanceService {
  private prisma = new PrismaClient();

  async getInvoices() {
    return this.prisma.invoice.findMany({
      include: {
        student: true,
        feeStructure: { include: { feeTemplate: true } },
        transactions: true,
      },
      orderBy: { issueDate: 'desc' }
    });
  }

  async createInvoice(data: any) {
    const { studentId, feeStructureId, invoiceNumber, totalAmount, dueDate } = data;
    return this.prisma.invoice.create({
      data: {
        studentId,
        feeStructureId,
        invoiceNumber,
        totalAmount,
        dueDate: new Date(dueDate),
        issueDate: new Date(),
        status: 'PENDING',
      }
    });
  }

  async processPayment(data: any) {
    const { invoiceId, amount, paymentMethod, transactionId } = data;
    
    // Create transaction
    const payment = await this.prisma.paymentTransaction.create({
      data: {
        invoiceId,
        amount: parseFloat(amount),
        paymentMethod,
        transactionId,
        status: 'SUCCESS'
      }
    });

    // Update invoice status
    const invoice = await this.prisma.invoice.findUnique({ where: { id: invoiceId } });
    if (!invoice) throw new BadRequestException('Invoice not found');
    
    const newAmountPaid = invoice.amountPaid + parseFloat(amount);
    let status = 'PENDING';
    if (newAmountPaid >= invoice.totalAmount) {
      status = 'PAID';
    } else if (newAmountPaid > 0) {
      status = 'PARTIAL';
    }

    await this.prisma.invoice.update({
      where: { id: invoiceId },
      data: { amountPaid: newAmountPaid, status }
    });

    return payment;
  }
}
