import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ConfigurationItemService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.configurationItem.create({ data });
  }

  async findAll() {
    return this.prisma.configurationItem.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.configurationItem.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('ConfigurationItem not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.configurationItem.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.configurationItem.delete({ where: { id } });
  }
}
