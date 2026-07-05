import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class UserService {
  private prisma = new PrismaClient();

  async create(createUserDto: any) {
    // Basic implementation for scaffold
    return this.prisma.user.create({
      data: {
        username: createUserDto.username,
        email: createUserDto.email,
        passwordHash: 'scaffolded_hash', // In real implementation, hash the password
        status: 'ACTIVE'
      }
    });
  }

  async findAll(institutionId?: string) {
    return this.prisma.user.findMany({
      where: institutionId ? { institutionId } : undefined,
      select: {
        id: true,
        username: true,
        email: true,
        status: true,
        institutionId: true,
      }
    });
  }

  async findOne(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        roles: {
          include: { role: true }
        }
      }
    });
  }
}
