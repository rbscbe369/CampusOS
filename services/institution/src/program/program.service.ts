import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ProgramService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.program.create({ data });
  }

  async findAll() {
    return this.prisma.program.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.program.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('Program not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.program.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.program.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
