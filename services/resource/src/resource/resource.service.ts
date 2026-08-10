import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ResourceService {
  private prisma = new PrismaClient();

  // -------------------------
  // INVENTORY MANAGEMENT
  // -------------------------
  async getInventory(institutionId: string) {
    return this.prisma.inventoryItem.findMany({
      where: { institutionId },
      orderBy: { name: 'asc' }
    });
  }

  async getLowStockAlerts(institutionId: string) {
    const items = await this.prisma.inventoryItem.findMany({
      where: { institutionId }
    });
    return items.filter((item: any) => item.quantity <= item.reorderLevel);
  }

  // -------------------------
  // FIXED ASSETS
  // -------------------------
  async getAssets(institutionId: string) {
    return this.prisma.fixedAsset.findMany({
      where: { institutionId },
      include: {
        assignedStudent: true,
        assignedFaculty: true,
        assignedRoom: true
      }
    });
  }

  // -------------------------
  // PROCUREMENT (PURCHASE ORDERS)
  // -------------------------
  async getPurchaseOrders(institutionId: string) {
    return this.prisma.purchaseOrder.findMany({
      where: { institutionId },
      include: {
        vendor: true,
        item: true
      },
      orderBy: { orderDate: 'desc' }
    });
  }

  async createPurchaseOrder(data: any) {
    return this.prisma.purchaseOrder.create({
      data: {
        institutionId: data.institutionId,
        vendorId: data.vendorId,
        itemId: data.itemId,
        quantity: parseInt(data.quantity),
        totalAmount: parseFloat(data.totalAmount),
        status: 'PENDING'
      }
    });
  }

  async markPODelivered(poId: string) {
    const po = await this.prisma.purchaseOrder.findUnique({ where: { id: poId }});
    if (!po) throw new NotFoundException('PO not found');

    // 1. Mark PO as DELIVERED
    const updatedPo = await this.prisma.purchaseOrder.update({
      where: { id: poId },
      data: { status: 'DELIVERED' }
    });

    // 2. Increase Inventory Quantity
    if (po.itemId) {
      await this.prisma.inventoryItem.update({
        where: { id: po.itemId },
        data: { quantity: { increment: po.quantity } }
      });
    }

    // 3. (Cross-Module) Automatically post an Expense to the Finance Engine
    await this.prisma.expense.create({
      data: {
        institutionId: po.institutionId,
        vendorId: po.vendorId,
        categoryId: 'dummy-category',
        issueDate: new Date(),
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Net 30
        amount: po.totalAmount,
        totalAmount: po.totalAmount,
        status: 'PENDING'
      }
    });

    return updatedPo;
  }
}
