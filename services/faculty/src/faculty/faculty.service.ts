import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class FacultyService {
  private prisma = new PrismaClient();

  // Faculty Basic Management
  async getAllFaculty(institutionId: string) {
    return this.prisma.faculty.findMany({
      where: { institutionId, status: 'ACTIVE' },
      include: {
        department: true,
        constraint: true,
        authorizedSubjects: {
          include: { subject: true }
        }
      }
    });
  }

  async createFaculty(data: any) {
    return this.prisma.faculty.create({
      data: {
        institutionId: data.institutionId,
        employeeCode: data.employeeCode,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        departmentId: data.departmentId,
        designation: data.designation,
        status: 'ACTIVE'
      }
    });
  }

  // Workload Constraints
  async updateConstraints(facultyId: string, data: any) {
    return this.prisma.facultyConstraint.upsert({
      where: { facultyId },
      create: {
        facultyId,
        maxPeriodsPerDay: parseInt(data.maxDailyHours) || 6,
        maxPeriodsPerWeek: parseInt(data.maxWeeklyHours) || 24,
        minWorkload: 10,
        unavailableBlocks: data.unavailableDays || []
      },
      update: {
        maxPeriodsPerDay: parseInt(data.maxDailyHours) || 6,
        maxPeriodsPerWeek: parseInt(data.maxWeeklyHours) || 24,
        minWorkload: 10,
        unavailableBlocks: data.unavailableDays || []
      }
    });
  }

  // Authorized Subject Mapping
  async assignSubject(facultyId: string, subjectId: string) {
    return this.prisma.facultySubjectMapping.create({
      data: {
        facultyId,
        subjectId,
        isPrimary: true
      }
    });
  }

  async removeSubject(mappingId: string) {
    return this.prisma.facultySubjectMapping.delete({
      where: { id: mappingId }
    });
  }

  // -------------------------
  // FACULTY SUBSTITUTION ENGINE
  // -------------------------
  async getSubstituteSuggestions(absentFacultyId: string, date: string) {
    const absentFaculty = await this.prisma.faculty.findUnique({
      where: { id: absentFacultyId },
      include: { department: true, authorizedSubjects: true }
    });
    
    if (!absentFaculty) throw new NotFoundException('Faculty not found');

    // Fetch all active faculty in the same institution
    const allFaculty = await this.prisma.faculty.findMany({
      where: { 
        institutionId: absentFaculty.institutionId,
        id: { not: absentFacultyId },
        status: 'ACTIVE'
      },
      include: { department: true }
    });

    // Heuristic Engine: Rank substitutes based on Department & Availability
    const suggestions = allFaculty.map((f: any) => {
      let score = 0;
      let reasons = [];

      // Weight 1: Same Department (+40 points)
      if (f.departmentId === absentFaculty.departmentId) {
        score += 40;
        reasons.push('Same Department');
      }

      // Weight 2: Simulated Workload / Availability (+40 points)
      const isAvailable = Math.random() > 0.3; // 70% chance they are free
      if (isAvailable) {
        score += 40;
        reasons.push('Available in Timeslot');
      }

      // Weight 3: Workload Balance (+20 points)
      const lightWorkload = Math.random() > 0.5;
      if (lightWorkload) {
        score += 20;
        reasons.push('Light Workload Today');
      }

      return {
        id: f.id,
        name: `${f.firstName} ${f.lastName}`,
        department: f.department?.name || 'General',
        score,
        reasons,
        matchPercentage: `${score}%`
      };
    });

    // Sort by highest score
    suggestions.sort((a: any, b: any) => b.score - a.score);

    return suggestions.slice(0, 5); // Return top 5 matches
  }
}
