import { PrismaClient } from '@campusos/database';
import { ExamSolverContext } from './types';

export class ExamLoader {
  constructor(private readonly prisma: PrismaClient) {}

  public async loadContext(institutionId: string, versionId: string): Promise<ExamSolverContext> {
    const context: ExamSolverContext = {
      institutionId,
      versionId,
      sessions: new Map(),
      papersToSchedule: [],
      assignments: [],
      paperEnrollments: new Map(),
    };

    // Load available exam sessions from database
    const dbSessions = await this.prisma.examinationSession.findMany({
      where: { /* versionId filter in a real scenario */ }
    });
    
    dbSessions.forEach(s => {
      context.sessions.set(s.id, {
        id: s.id,
        date: s.date.toISOString().split('T')[0],
        startTime: s.startTime,
        endTime: s.endTime,
        type: 'MORNING' // simplistic mapping
      });
    });

    // Load papers
    const dbPapers = await this.prisma.examinationPaper.findMany({
      where: { /* versionId filter */ }
    });

    dbPapers.forEach(p => {
      context.papersToSchedule.push({
        id: p.id,
        subjectId: p.subjectId,
        courseId: 'course-1',
        semesterId: 'sem-1',
        durationMinutes: p.durationMinutes,
        enrolledStudentsCount: 50,
        isPractical: false
      });
      // Mock enrollment data (would be aggregated via joins in production)
      context.paperEnrollments.set(p.id, new Set(['s1', 's2', 's3']));
    });

    return context;
  }
}
