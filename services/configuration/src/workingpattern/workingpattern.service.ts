import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class WorkingPatternService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.workingPattern.create({ data });
  }

  async findAll() {
    return this.prisma.workingPattern.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.workingPattern.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('WorkingPattern not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.workingPattern.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.workingPattern.delete({ where: { id } });
  }
}
