import { PrismaClient } from '@campusos/database';
import { SolverContext } from './types';

export class TimetablePublisher {
  constructor(private readonly prisma: PrismaClient) {}

  public async publishToDatabase(
    versionId: string,
    context: SolverContext,
    institutionId: string
  ): Promise<void> {
    
    // Clear existing slots for this version to allow re-generation
    await this.prisma.timetableSlot.deleteMany({
      where: { versionId },
    });

    // Map CSP assignments to Prisma Create Inputs
    const createData = context.assignments.map((assignment) => ({
      versionId,
      dayOfWeek: assignment.dayOfWeek,
      timeBlockId: assignment.timeBlockId,
      subjectId: assignment.subjectId,
      facultyId: assignment.facultyId,
      roomId: assignment.roomId,
      courseId: assignment.courseId,
      semesterId: assignment.semesterId,
      sectionId: assignment.sectionId,
      status: 'PUBLISHED',
      institutionId,
    }));

    // Bulk Insert
    if (createData.length > 0) {
      await this.prisma.timetableSlot.createMany({
        data: createData,
      });
    }

    // Generate Diagnostic Report
    console.log(`[Timetable Engine] Successfully published ${createData.length} slots for version ${versionId}`);
  }
}
