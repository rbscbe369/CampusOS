import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class SubjectService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.subject.create({ data });
  }

  async findAll() {
    return this.prisma.subject.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.subject.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('Subject not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.subject.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.subject.delete({ where: { id } });
  }
}
