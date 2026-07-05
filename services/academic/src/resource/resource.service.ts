import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ResourceService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.resource.create({ data });
  }

  async findAll() {
    return this.prisma.resource.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.resource.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('Resource not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.resource.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.resource.delete({ where: { id } });
  }
}
