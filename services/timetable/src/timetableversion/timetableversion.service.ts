import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class TimetableVersionService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.timetableVersion.create({ data });
  }

  async findAll() {
    return this.prisma.timetableVersion.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.timetableVersion.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('TimetableVersion not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.timetableVersion.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.timetableVersion.delete({ where: { id } });
  }
}
