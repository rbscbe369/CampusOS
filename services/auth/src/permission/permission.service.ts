import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class PermissionService {
  private prisma = new PrismaClient();

  async findAll() {
    return this.prisma.permission.findMany();
  }
}
