import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class TimetableConflictService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.timetableConflict.create({ data });
  }

  async findAll() {
    return this.prisma.timetableConflict.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.timetableConflict.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('TimetableConflict not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.timetableConflict.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.timetableConflict.delete({ where: { id } });
  }
}
