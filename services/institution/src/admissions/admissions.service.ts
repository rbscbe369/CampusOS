import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAdmissionDto } from './dto/create-admission.dto';

@Injectable()
export class AdmissionsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateAdmissionDto): Promise<any> {
    // Check if admission number already exists in this institution
    const existing = await this.prisma.student.findUnique({
      where: {
        institutionId_admissionNumber: {
          institutionId: dto.institutionId,
          admissionNumber: dto.admissionNumber,
        }
      }
    });

    if (existing) {
      throw new ConflictException('A student with this admission number already exists in this institution.');
    }

    return this.prisma.student.create({
      data: {
        institutionId: dto.institutionId,
        admissionNumber: dto.admissionNumber,
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email || null,
        phone: dto.phone || null,
        gender: dto.gender || null,
        dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : null,
        bloodGroup: dto.bloodGroup || null,
        programId: dto.programId || null,
        courseId: dto.courseId || null,
        hostelRequired: dto.hostelRequired || false,
        transportRequired: dto.transportRequired || false,
        status: 'ACTIVE',
      }
    });
  }

  async findAll(institutionId: string): Promise<any> {
    return this.prisma.student.findMany({
      where: { institutionId },
      orderBy: { firstName: 'asc' }
    });
  }

  // -------------------------
  // ADMISSIONS LEAD CRM
  // -------------------------
  async getLeads(institutionId: string) {
    return this.prisma.admissionLead.findMany({
      where: { institutionId },
      orderBy: { createdAt: 'desc' }
    });
  }

  async createLead(data: any) {
    return this.prisma.admissionLead.create({
      data: {
        institutionId: data.institutionId,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        source: data.source || 'WALK_IN',
        programId: data.programId,
        status: 'NEW',
        notes: data.notes
      }
    });
  }

  async updateLeadStatus(id: string, status: string) {
    return this.prisma.admissionLead.update({
      where: { id },
      data: { status }
    });
  }
}
