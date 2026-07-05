import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ExaminationSessionService {
  private prisma = new PrismaClient();

  async create(data: any) { return this.prisma.examinationSession.create({ data }); }
  async findAll() { return this.prisma.examinationSession.findMany(); }
  async findOne(id: string) { return this.prisma.examinationSession.findUnique({ where: { id } }); }
  async update(id: string, data: any) { return this.prisma.examinationSession.update({ where: { id }, data }); }
  async delete(id: string) { return this.prisma.examinationSession.delete({ where: { id } }); }
}
