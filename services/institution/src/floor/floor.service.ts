import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class FloorService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.floor.create({ data });
  }

  async findAll() {
    return this.prisma.floor.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.floor.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('Floor not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.floor.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.floor.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
