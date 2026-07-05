import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ShiftService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.shift.create({ data });
  }

  async findAll() {
    return this.prisma.shift.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.shift.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('Shift not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.shift.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.shift.delete({ where: { id } });
  }
}
