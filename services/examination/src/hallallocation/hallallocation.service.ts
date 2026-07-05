import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class HallAllocationService {
  private prisma = new PrismaClient();

  async create(data: any) { return this.prisma.hallAllocation.create({ data }); }
  async findAll() { return this.prisma.hallAllocation.findMany(); }
  async findOne(id: string) { return this.prisma.hallAllocation.findUnique({ where: { id } }); }
  async update(id: string, data: any) { return this.prisma.hallAllocation.update({ where: { id }, data }); }
  async delete(id: string) { return this.prisma.hallAllocation.delete({ where: { id } }); }
}
