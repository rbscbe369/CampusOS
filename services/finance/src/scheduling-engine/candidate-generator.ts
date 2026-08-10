import { SolverSession, SolverContext, SolverTimeBlock, SolverRoom } from './types';
import { ConflictDetector } from './conflict-detector';

export class CandidateGenerator {
  
  /**
   * Minimum Remaining Values (MRV) Heuristic
   * Sorts sessions so the hardest ones are scheduled first.
   */
  public static orderSessionsByMRV(context: SolverContext): SolverSession[] {
    return context.sessionsToSchedule.sort((a, b) => {
      // Priority 1: Labs (hardest to schedule because of specific room needs)
      if (a.isLab && !b.isLab) return -1;
      if (!a.isLab && b.isLab) return 1;

      // Priority 2: Duration (Multi-block sessions are harder)
      if (a.durationInBlocks > b.durationInBlocks) return -1;
      if (a.durationInBlocks < b.durationInBlocks) return 1;

      // Priority 3: Faculty availability constraint (Degree Heuristic approximation)
      const facultyALoad = context.facultyWorkload.get(a.facultyId) || 0;
      const facultyBLoad = context.facultyWorkload.get(b.facultyId) || 0;
      return facultyBLoad - facultyALoad; // Higher load first
    });
  }

  /**
   * Least Constraining Value (LCV) Heuristic approximation
   * Returns a list of valid (TimeBlock, Room) pairs for a given session.
   */
  public static generateValidDomains(
    session: SolverSession,
    context: SolverContext
  ): { timeBlock: SolverTimeBlock; room: SolverRoom }[] {
    const validPairs: { timeBlock: SolverTimeBlock; room: SolverRoom }[] = [];

    // LCV: Try to use department-specific rooms first, then generic rooms
    const preferredRooms = Array.from(context.rooms.values()).sort((r1, r2) => {
      // Labs to labs
      if (session.isLab) {
        if (r1.isLab && !r2.isLab) return -1;
        if (!r1.isLab && r2.isLab) return 1;
      }
      return 0;
    });

    for (const timeBlock of context.timeBlocks.values()) {
      if (timeBlock.isBreak) continue;

      for (const room of preferredRooms) {
        const { valid } = ConflictDetector.isValidAssignment(session, timeBlock, room, context);
        if (valid) {
          validPairs.push({ timeBlock, room });
        }
      }
    }

    return validPairs;
  }
}
