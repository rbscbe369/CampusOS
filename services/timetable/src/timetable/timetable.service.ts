import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class TimetableService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.timetable.create({ data });
  }

  async findAll() {
    return this.prisma.timetable.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.timetable.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('Timetable not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.timetable.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.timetable.delete({ where: { id } });
  }

  async getSlots(versionId: string) {
    return this.prisma.timetableSlot.findMany({
      where: { versionId },
      include: {
        timeBlock: true,
        faculty: true,
        subject: true,
        resource: true
      }
    });
  }

  async createSlot(data: any) {
    return this.prisma.timetableSlot.create({
      data: {
        versionId: data.versionId,
        dayOfWeek: data.dayOfWeek,
        timeBlockId: data.timeBlockId,
        subjectId: data.subjectId,
        facultyId: data.facultyId,
        resourceId: data.resourceId
      },
      include: {
        timeBlock: true,
        faculty: true,
        subject: true,
        resource: true
      }
    });
  }
}
