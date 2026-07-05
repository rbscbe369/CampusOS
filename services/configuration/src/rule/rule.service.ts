import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class RuleService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.rule.create({ data });
  }

  async findAll() {
    return this.prisma.rule.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.rule.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('Rule not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.rule.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.rule.delete({ where: { id } });
  }
}
