import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class FacultyService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.faculty.create({ data });
  }

  async findAll() {
    return this.prisma.faculty.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.faculty.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('Faculty not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.faculty.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.faculty.delete({ where: { id } });
  }
}
