import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class DepartmentService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.department.create({ data });
  }

  async findAll() {
    return this.prisma.department.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.department.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('Department not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.department.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.department.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
