import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class SeatingPlanService {
  private prisma = new PrismaClient();

  async create(data: any) { return this.prisma.seatingPlan.create({ data }); }
  async findAll() { return this.prisma.seatingPlan.findMany(); }
  async findOne(id: string) { return this.prisma.seatingPlan.findUnique({ where: { id } }); }
  async update(id: string, data: any) { return this.prisma.seatingPlan.update({ where: { id }, data }); }
  async delete(id: string) { return this.prisma.seatingPlan.delete({ where: { id } }); }
}
