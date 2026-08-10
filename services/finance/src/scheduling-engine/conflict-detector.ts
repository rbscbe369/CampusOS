import {
  SolverSession,
  SolverTimeBlock,
  SolverRoom,
  SolverContext,
  TimetableAssignment,
} from './types';

export class ConflictDetector {
  
  // Forward checking during assignment
  public static isValidAssignment(
    session: SolverSession,
    timeBlock: SolverTimeBlock,
    room: SolverRoom,
    context: SolverContext
  ): { valid: boolean; reason?: string } {
    
    // 1. Check Faculty Double Booking
    const facultyBusy = context.assignments.some(
      (a) => a.facultyId === session.facultyId && a.timeBlockId === timeBlock.id
    );
    if (facultyBusy) return { valid: false, reason: 'Faculty Double Booking' };

    // 2. Check Room Double Booking
    const roomBusy = context.assignments.some(
      (a) => a.roomId === room.id && a.timeBlockId === timeBlock.id
    );
    if (roomBusy) return { valid: false, reason: 'Room Double Booking' };

    // 3. Check Section Double Booking (Students can't be in two places)
    const sectionBusy = context.assignments.some(
      (a) => a.sectionId === session.sectionId && a.timeBlockId === timeBlock.id
    );
    if (sectionBusy) return { valid: false, reason: 'Section Double Booking' };

    // 4. Lab Requirements
    if (session.isLab && !room.isLab) {
      return { valid: false, reason: 'Requires Lab Room' };
    }

    // 5. Faculty Max Workload Check
    const faculty = context.faculty.get(session.facultyId);
    const currentLoad = context.facultyWorkload.get(session.facultyId) || 0;
    if (faculty && currentLoad + session.durationInBlocks > faculty.maxWeeklyHours) {
      return { valid: false, reason: 'Faculty Max Workload Exceeded' };
    }

    return { valid: true };
  }

  // Identifies conflicts in a fully completed schedule (used in repair passes)
  public static validateFullSchedule(context: SolverContext): string[] {
    const conflicts: string[] = [];
    const facultyMap = new Map<string, Set<string>>();
    const roomMap = new Map<string, Set<string>>();
    const sectionMap = new Map<string, Set<string>>();

    for (const a of context.assignments) {
      // Faculty Map
      if (!facultyMap.has(a.facultyId)) facultyMap.set(a.facultyId, new Set());
      if (facultyMap.get(a.facultyId)!.has(a.timeBlockId)) conflicts.push(`Faculty ${a.facultyId} double booked at ${a.timeBlockId}`);
      facultyMap.get(a.facultyId)!.add(a.timeBlockId);

      // Room Map
      if (!roomMap.has(a.roomId)) roomMap.set(a.roomId, new Set());
      if (roomMap.get(a.roomId)!.has(a.timeBlockId)) conflicts.push(`Room ${a.roomId} double booked at ${a.timeBlockId}`);
      roomMap.get(a.roomId)!.add(a.timeBlockId);

      // Section Map
      if (!sectionMap.has(a.sectionId)) sectionMap.set(a.sectionId, new Set());
      if (sectionMap.get(a.sectionId)!.has(a.timeBlockId)) conflicts.push(`Section ${a.sectionId} double booked at ${a.timeBlockId}`);
      sectionMap.get(a.sectionId)!.add(a.timeBlockId);
    }

    return conflicts;
  }
}
