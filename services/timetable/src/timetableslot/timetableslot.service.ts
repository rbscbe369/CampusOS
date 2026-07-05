import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class TimetableSlotService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.timetableSlot.create({ data });
  }

  async findAll() {
    return this.prisma.timetableSlot.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.timetableSlot.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('TimetableSlot not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.timetableSlot.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.timetableSlot.delete({ where: { id } });
  }
}
