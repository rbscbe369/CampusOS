import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class TimeBlockService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.timeBlock.create({ data });
  }

  async findAll() {
    return this.prisma.timeBlock.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.timeBlock.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('TimeBlock not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.timeBlock.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.timeBlock.delete({ where: { id } });
  }
}
