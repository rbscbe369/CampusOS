import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class StudentService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.student.create({ data });
  }

  async findAll() {
    return this.prisma.student.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.student.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('Student not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.student.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.student.delete({ where: { id } });
  }
}
