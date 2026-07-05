import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class CampusService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.campus.create({ data });
  }

  async findAll() {
    return this.prisma.campus.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.campus.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('Campus not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.campus.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.campus.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
