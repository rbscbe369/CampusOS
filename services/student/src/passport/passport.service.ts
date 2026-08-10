import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePassportDto } from './dto/create-passport.dto';

@Injectable()
export class PassportService {
  constructor(private readonly prisma: PrismaService) {}

  async mintPassport(createDto: CreatePassportDto): Promise<any> {
    // Generate a unique DIG-COS ID (e.g. DIG-COS-2026-[random 6 digits])
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const globalStudentId = `DIG-COS-2026-${randomSuffix}`;

    return this.prisma.globalStudentPassport.create({
      data: {
        globalStudentId,
        firstName: createDto.firstName,
        lastName: createDto.lastName,
        dateOfBirth: new Date(createDto.dateOfBirth),
        identityJson: createDto.identityJson || {},
        currentStatus: 'ACTIVE',
      },
    });
  }

  async findAll(): Promise<any> {
    return this.prisma.globalStudentPassport.findMany({
      orderBy: { createdAt: 'desc' }
    });
  }

  async findOne(id: string): Promise<any> {
    const passport = await this.prisma.globalStudentPassport.findUnique({
      where: { id },
      include: {
        transfers: true,
        digitalCertificates: true,
        historicalRecords: true,
      }
    });
    if (!passport) {
      throw new NotFoundException(`Passport with ID ${id} not found.`);
    }
    return passport;
  }

  async addCertificate(passportId: string, data: any): Promise<any> {
    // Basic validation
    const passport = await this.prisma.globalStudentPassport.findUnique({ where: { id: passportId }});
    if(!passport) throw new NotFoundException('Passport not found');

    return this.prisma.digitalCertificate.create({
      data: {
        passportId,
        providerId: data.providerId || 'prov-default-001',
        certificateName: data.certificateName,
        issueDate: new Date(data.issueDate),
        expiryDate: data.expiryDate ? new Date(data.expiryDate) : null,
        credentialUrl: data.credentialUrl,
        verified: true // Assuming trusted institutional issuance
      }
    });
  }

  async addHistoricalRecord(passportId: string, data: any): Promise<any> {
    const passport = await this.prisma.globalStudentPassport.findUnique({ where: { id: passportId }});
    if(!passport) throw new NotFoundException('Passport not found');

    return this.prisma.historicalAcademicRecord.create({
      data: {
        passportId,
        organizationId: data.organizationId || 'org-internal',
        academicYear: data.academicYear,
        term: data.term,
        subjectCode: data.subjectCode,
        subjectName: data.subjectName,
        internalMarks: data.internalMarks ? parseFloat(data.internalMarks) : null,
        externalMarks: data.externalMarks ? parseFloat(data.externalMarks) : null,
        totalMarks: data.totalMarks ? parseFloat(data.totalMarks) : null,
        grade: data.grade,
        teacherRemarks: data.teacherRemarks,
        isImmutable: true,
      }
    });
  }
}
