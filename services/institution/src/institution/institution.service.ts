import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class InstitutionService {
  private prisma = new PrismaClient();

  async create(data: any) {
    const existing = await this.prisma.institution.findUnique({ where: { code: data.code } });
    if (existing) throw new ConflictException('Institution code already exists');
    
    return this.prisma.institution.create({
      data: {
        code: data.code,
        name: data.name,
        shortName: data.shortName,
        institutionType: data.institutionType,
        status: 'ACTIVE',
        settings: {
          create: {
            settings: {}
          }
        }
      },
      include: { settings: true }
    });
  }

  async findAll() {
    return this.prisma.institution.findMany({
      where: { deletedAt: null }
    });
  }

  async findOne(id: string) {
    const institution = await this.prisma.institution.findUnique({
      where: { id },
      include: {
        campuses: true,
        departments: true,
        academicYears: true,
      }
    });
    if (!institution || institution.deletedAt) throw new NotFoundException('Institution not found');
    return institution;
  }

  async update(id: string, data: any) {
    return this.prisma.institution.update({
      where: { id },
      data
    });
  }

  async softDelete(id: string) {
    return this.prisma.institution.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
  }
}
