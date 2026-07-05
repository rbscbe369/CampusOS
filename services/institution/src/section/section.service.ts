import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class SectionService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.section.create({ data });
  }

  async findAll() {
    return this.prisma.section.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.section.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('Section not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.section.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.section.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
