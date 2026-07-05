import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class CalendarEventService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.calendarEvent.create({ data });
  }

  async findAll() {
    return this.prisma.calendarEvent.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.calendarEvent.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('CalendarEvent not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.calendarEvent.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.calendarEvent.delete({ where: { id } });
  }
}
