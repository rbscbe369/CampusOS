import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class BatchService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.batch.create({ data });
  }

  async findAll() {
    return this.prisma.batch.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.batch.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('Batch not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.batch.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.batch.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
