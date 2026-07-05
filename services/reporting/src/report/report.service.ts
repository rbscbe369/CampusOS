import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ReportService {
  private prisma = new PrismaClient();

  async create(data: any) { return this.prisma.report.create({ data }); }
  async findAll() { return this.prisma.report.findMany(); }
  async findOne(id: string) { return this.prisma.report.findUnique({ where: { id } }); }
  async update(id: string, data: any) { return this.prisma.report.update({ where: { id }, data }); }
  async delete(id: string) { return this.prisma.report.delete({ where: { id } }); }
}
