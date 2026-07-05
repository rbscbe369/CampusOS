import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class InvigilatorAllocationService {
  private prisma = new PrismaClient();

  async create(data: any) { return this.prisma.invigilatorAllocation.create({ data }); }
  async findAll() { return this.prisma.invigilatorAllocation.findMany(); }
  async findOne(id: string) { return this.prisma.invigilatorAllocation.findUnique({ where: { id } }); }
  async update(id: string, data: any) { return this.prisma.invigilatorAllocation.update({ where: { id }, data }); }
  async delete(id: string) { return this.prisma.invigilatorAllocation.delete({ where: { id } }); }
}
