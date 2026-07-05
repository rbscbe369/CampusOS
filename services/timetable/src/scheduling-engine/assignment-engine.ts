import { SolverContext, TimetableAssignment } from './types';
import { CandidateGenerator } from './candidate-generator';

export class AssignmentEngine {
  
  /**
   * The core CSP Recursive Backtracking Loop.
   * Returns true if a valid schedule is found, false if unresolvable.
   */
  public static solve(context: SolverContext): boolean {
    // 1. Check if we are done
    if (context.sessionsToSchedule.length === 0) {
      return true;
    }

    // 2. Select unassigned variable using MRV
    const orderedSessions = CandidateGenerator.orderSessionsByMRV(context);
    const currentSession = orderedSessions[0];
    
    // Remove from unassigned pool
    context.sessionsToSchedule = context.sessionsToSchedule.filter(s => s.id !== currentSession.id);

    // 3. Generate Valid Domains (LCV)
    const validDomains = CandidateGenerator.generateValidDomains(currentSession, context);

    for (const domain of validDomains) {
      // Forward Checking passed via domain generation
      
      const assignment: TimetableAssignment = {
        sessionId: currentSession.id,
        subjectId: currentSession.subjectId,
        facultyId: currentSession.facultyId,
        roomId: domain.room.id,
        timeBlockId: domain.timeBlock.id,
        dayOfWeek: domain.timeBlock.dayOfWeek,
        courseId: currentSession.courseId,
        semesterId: currentSession.semesterId,
        sectionId: currentSession.sectionId
      };

      // Apply Assignment
      context.assignments.push(assignment);
      const currentLoad = context.facultyWorkload.get(currentSession.facultyId) || 0;
      context.facultyWorkload.set(currentSession.facultyId, currentLoad + currentSession.durationInBlocks);

      // Recursive Backtracking
      if (this.solve(context)) {
        return true; // Success!
      }

      // Rollback Assignment (Backtrack)
      context.assignments.pop();
      context.facultyWorkload.set(currentSession.facultyId, currentLoad);
    }

    // 4. Backtrack Triggered: Put session back and fail this branch
    context.sessionsToSchedule.push(currentSession);
    return false;
  }
}
