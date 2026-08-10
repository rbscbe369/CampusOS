import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ExaminationService {
  private prisma = new PrismaClient();

  async create(data: any) { return this.prisma.examination.create({ data }); }
  async findAll() { return this.prisma.examination.findMany({ include: { academicYear: true, versions: true } }); }
  async findOne(id: string) { return this.prisma.examination.findUnique({ where: { id }, include: { versions: true } }); }
  async update(id: string, data: any) { return this.prisma.examination.update({ where: { id }, data }); }
  async delete(id: string) { return this.prisma.examination.delete({ where: { id } }); }

  async getSessions(versionId: string) {
    return this.prisma.examinationSession.findMany({
      where: { versionId },
      include: {
        papers: {
          include: { subject: true }
        }
      },
      orderBy: { date: 'asc' }
    });
  }

  async createSession(data: any) {
    const { versionId, date, sessionType, startTime, endTime, subjectId } = data;
    
    // Create the session
    const session = await this.prisma.examinationSession.create({
      data: {
        versionId,
        date: new Date(date),
        sessionType,
        startTime,
        endTime,
      }
    });

    // Optionally create a paper for this session immediately if provided
    if (subjectId) {
      await this.prisma.examinationPaper.create({
        data: {
          sessionId: session.id,
          subjectId,
          durationMinutes: 180,
          maximumMarks: 100,
          passMarks: 40
        }
      });
    }

    return session;
  }
}
