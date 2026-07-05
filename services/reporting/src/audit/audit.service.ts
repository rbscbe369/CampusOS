import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class AuditService {
  private prisma = new PrismaClient();

  async create(data: any) { return this.prisma.audit.create({ data }); }
  async findAll() { return this.prisma.audit.findMany(); }
  async findOne(id: string) { return this.prisma.audit.findUnique({ where: { id } }); }
  async update(id: string, data: any) { return this.prisma.audit.update({ where: { id }, data }); }
  async delete(id: string) { return this.prisma.audit.delete({ where: { id } }); }
}
