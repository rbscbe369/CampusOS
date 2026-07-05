import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class AcademicYearService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.academicYear.create({ data });
  }

  async findAll() {
    return this.prisma.academicYear.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.academicYear.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('AcademicYear not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.academicYear.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.academicYear.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
