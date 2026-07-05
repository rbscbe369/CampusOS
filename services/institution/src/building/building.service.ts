import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class BuildingService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.building.create({ data });
  }

  async findAll() {
    return this.prisma.building.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.building.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('Building not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.building.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.building.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
