import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ReportService {
  private prisma = new PrismaClient();

  async create(data: any) { return { id: '1', ...data }; }
  async findAll() { return []; }
  async findOne(id: string) { return { id }; }
  async update(id: string, data: any) { return { id, ...data }; }
  async delete(id: string) { return { id }; }
}
