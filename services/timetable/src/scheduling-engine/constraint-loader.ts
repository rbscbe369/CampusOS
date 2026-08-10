import { PrismaClient } from '@campusos/database';
import { SolverContext, SolverSubject, SolverFaculty, SolverRoom, SolverTimeBlock, SolverSession } from './types';

export class ConstraintLoader {
  constructor(private readonly prisma: PrismaClient) {}

  public async loadContext(institutionId: string, versionId: string): Promise<SolverContext> {
    const context: SolverContext = {
      institutionId,
      subjects: new Map(),
      faculty: new Map(),
      rooms: new Map(),
      timeBlocks: new Map(),
      sessionsToSchedule: [],
      assignments: [],
      facultyWorkload: new Map(),
    };

    // Note: In a production scenario, these would be massive parallel queries.
    // We are simulating the payload load for the CSP solver.

    // 1. Load Rooms
    const rooms = await this.prisma.resource.findMany({
      where: { institutionId, resourceType: 'ROOM', status: 'ACTIVE' },
    });
    rooms.forEach(r => {
      context.rooms.set(r.id, {
        id: r.id,
        name: r.name,
        capacity: r.capacity || 30,
        isLab: r.resourceType === 'LAB',
        departmentId: (r as any).departmentId || undefined,
      });
    });

    // 2. Load Faculty
    const faculties = await this.prisma.faculty.findMany({
      where: { institutionId, status: 'ACTIVE' },
    });
    faculties.forEach(f => {
      context.faculty.set(f.id, {
        id: f.id,
        name: `${f.firstName} ${f.lastName}`,
        departmentId: f.departmentId,
        maxWeeklyHours: 40, // Usually pulled from config rules
      });
    });

    // 3. Load Subjects
    const subjects = await this.prisma.subject.findMany({
      where: { institutionId, status: 'ACTIVE' },
      include: {
        semester: {
          include: {
            sections: {
              where: { status: 'ACTIVE' }
            }
          }
        }
      }
    });
    subjects.forEach(s => {
      context.subjects.set(s.id, {
        id: s.id,
        name: s.name,
        weeklyHours: s.credits || 4, // simplistic mapping
        isLab: !s.isTheory,
        requiredRoomCapacity: 30,
        departmentId: s.departmentId,
      });
    });

    // 4. TimeBlocks (Simulated loading for standard 5-day week)
    // Normally these come from the working pattern / shift configuration.
    const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
    let blockId = 1;
    for (const day of days) {
      for (let period = 1; period <= 8; period++) {
        const id = `tb-${blockId++}`;
        context.timeBlocks.set(id, {
          id,
          dayOfWeek: day,
          startTime: `${8 + period}:00`,
          endTime: `${9 + period}:00`,
          isBreak: period === 4, // 4th period is break
          shiftId: 'morning-shift',
        });
      }
    }

    // 5. Generate Sessions to Schedule
    // For every active subject offering, we need to schedule N sessions per week per active section.
    let sessionIdCounter = 1;
    for (const subject of subjects) {
      // Find a faculty mapped to this subject's department (mock logic for demo)
      const eligibleFaculty = faculties.find(f => f.departmentId === subject.departmentId);
      if (!eligibleFaculty) continue;

      const sessionsNeeded = subject.credits || 4; // Use credits as proxy for weekly hours
      
      const targetSections = subject.semester?.sections?.length ? subject.semester.sections : [{ id: 'mock-sec', name: 'Default' }];

      for (const section of targetSections) {
        for (let i = 0; i < sessionsNeeded; i++) {
          context.sessionsToSchedule.push({
            id: `session-${sessionIdCounter++}`,
            subjectId: subject.id,
            facultyId: eligibleFaculty.id,
            courseId: subject.semester?.courseId || 'mock-course',
            semesterId: subject.semesterId || 'mock-sem',
            sectionId: section.id,
            isLab: !subject.isTheory,
            durationInBlocks: 1,
          });
        }
      }
    }

    return context;
  }
}
