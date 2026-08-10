import { AbsentSession, CandidateFaculty } from './types';

export class CandidateGenerator {
  /**
   * Generates a list of ELIGIBLE candidates by strictly enforcing Hard Constraints.
   * If a faculty member is already teaching during this timeBlock, or is maxed out,
   * they are immediately dropped from the candidate pool.
   */
  public static getEligibleCandidates(
    absentSession: AbsentSession,
    allFaculty: CandidateFaculty[]
  ): CandidateFaculty[] {
    const eligible: CandidateFaculty[] = [];

    for (const faculty of allFaculty) {
      // Hard Constraint 1: Already teaching at this exact time?
      if (faculty.assignedTimeBlocks.includes(absentSession.timeBlockId)) {
        continue;
      }

      // Hard Constraint 2: Will this push them over their max weekly hours?
      // Assuming a standard 1 block duration for this check.
      if (faculty.currentWorkload + 1 > faculty.maxWorkload) {
        continue;
      }

      // Hard Constraint 3: Are they the original faculty?
      if (faculty.id === absentSession.originalFacultyId) {
        continue;
      }

      eligible.push(faculty);
    }

    return eligible;
  }
}
