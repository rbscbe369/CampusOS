import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class HallTicketService {
  private prisma = new PrismaClient();

  async create(data: any) { return this.prisma.hallTicket.create({ data }); }
  async findAll() { return this.prisma.hallTicket.findMany(); }
  async findOne(id: string) { return this.prisma.hallTicket.findUnique({ where: { id } }); }
  async update(id: string, data: any) { return this.prisma.hallTicket.update({ where: { id }, data }); }
  async delete(id: string) { return this.prisma.hallTicket.delete({ where: { id } }); }
}
