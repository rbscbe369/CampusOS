import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class RoleService {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.role.create({ data });
  }

  async findAll(institutionId?: string) {
    return this.prisma.role.findMany({
      where: institutionId ? { institutionId } : undefined,
      include: {
        permissions: { include: { permission: true } }
      }
    });
  }
}
