import { InvigilatorFaculty, ExamDutySlot } from './types';

export class CandidateGenerator {
  /**
   * Evaluates Hard Constraints to return only eligible faculty for a specific duty slot.
   */
  public static getEligibleCandidates(
    dutySlot: ExamDutySlot,
    facultyPool: IterableIterator<InvigilatorFaculty>
  ): InvigilatorFaculty[] {
    const eligible: InvigilatorFaculty[] = [];

    for (const faculty of facultyPool) {
      // Hard Constraint 1: On Leave
      if (faculty.onLeave) continue;

      // Hard Constraint 2: Double-Booked (Teaching a normal class at this time)
      if (faculty.assignedTimeBlocks.includes(dutySlot.timeBlockId)) continue;

      // Hard Constraint 3: Max Duties Reached
      if (faculty.invigilationsThisWeek >= faculty.maxWeeklyDuties) continue;

      eligible.push(faculty);
    }

    return eligible;
  }
}
