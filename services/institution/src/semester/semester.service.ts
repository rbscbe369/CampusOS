import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class SemesterService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.semester.create({ data });
  }

  async findAll() {
    return this.prisma.semester.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.semester.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('Semester not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.semester.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.semester.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
