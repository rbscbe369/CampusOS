import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrganizationUnitDto } from './dto/create-organization-unit.dto';

@Injectable()
export class OrganizationUnitService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDto: CreateOrganizationUnitDto) {
    let lineagePath = '';
    if (createDto.parentId) {
      const parent = await this.prisma.organizationUnit.findUnique({
        where: { id: createDto.parentId }
      });
      if (!parent) {
        throw new NotFoundException(`Parent Organization with ID ${createDto.parentId} not found.`);
      }
      lineagePath = `${parent.lineagePath}${createDto.parentId}/`;
    } else {
      lineagePath = '/';
    }

    return this.prisma.organizationUnit.create({
      data: {
        name: createDto.name,
        code: createDto.code,
        levelId: createDto.levelId,
        parentId: createDto.parentId || null,
        lineagePath: lineagePath,
        status: createDto.status ?? 'ACTIVE',
      },
    });
  }

  async findAll() {
    return this.prisma.organizationUnit.findMany({
      include: {
        children: true,
      }
    });
  }

  async findOne(id: string) {
    const org = await this.prisma.organizationUnit.findUnique({
      where: { id },
      include: {
        children: true,
      }
    });
    if (!org) {
      throw new NotFoundException(`Organization with ID ${id} not found.`);
    }
    return org;
  }
}
