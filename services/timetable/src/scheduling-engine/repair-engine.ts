import { SolverContext, TimetableAssignment } from './types';
import { ConflictDetector } from './conflict-detector';

export class RepairEngine {
  /**
   * Attempts to forcefully swap an unassigned session with an assigned session
   * to resolve a deep backtracking failure.
   */
  public static attemptRepair(
    failedSessionId: string,
    context: SolverContext
  ): boolean {
    console.warn(`[Repair Engine] Triggered for unassigned session: ${failedSessionId}`);

    // Find the session in the remaining pool
    const sessionToRepair = context.sessionsToSchedule.find(s => s.id === failedSessionId);
    if (!sessionToRepair) return false;

    // Local Search Repair: Look at existing assignments that share the same faculty or room
    const relatedAssignments = context.assignments.filter(
      a => a.facultyId === sessionToRepair.facultyId || a.subjectId === sessionToRepair.subjectId
    );

    for (const assigned of relatedAssignments) {
      // Try to remove 'assigned', place 'sessionToRepair' in its spot, and see if 'assigned' can be placed elsewhere
      const originalTimeBlock = assigned.timeBlockId;
      const originalRoom = assigned.roomId;

      // Swap attempt logic (simplified for deterministic structural repair)
      // In a full production scenario, this recursive chain can go N levels deep.
      // Here we do a 1-level swap evaluation.
      const targetTimeBlock = context.timeBlocks.get(originalTimeBlock);
      const targetRoom = context.rooms.get(originalRoom);

      if (!targetTimeBlock || !targetRoom) continue;

      // Temporarily remove assigned
      context.assignments = context.assignments.filter(a => a.sessionId !== assigned.sessionId);

      // Check if sessionToRepair can take its spot
      const { valid } = ConflictDetector.isValidAssignment(sessionToRepair, targetTimeBlock, targetRoom, context);
      
      if (valid) {
        // We found a swap!
        // Push the new assignment
        context.assignments.push({
          sessionId: sessionToRepair.id,
          subjectId: sessionToRepair.subjectId,
          facultyId: sessionToRepair.facultyId,
          roomId: targetRoom.id,
          timeBlockId: targetTimeBlock.id,
          dayOfWeek: targetTimeBlock.dayOfWeek,
          courseId: sessionToRepair.courseId,
          semesterId: sessionToRepair.semesterId,
          sectionId: sessionToRepair.sectionId
        });
        
        // Push the old assignment back to the unassigned pool to be re-solved
        context.sessionsToSchedule.push(context.sessionsToSchedule.find(s => s.id === assigned.sessionId)!);
        // Remove sessionToRepair from unassigned
        context.sessionsToSchedule = context.sessionsToSchedule.filter(s => s.id !== sessionToRepair.id);

        console.log(`[Repair Engine] Successfully swapped ${sessionToRepair.id} with ${assigned.sessionId}`);
        return true;
      }

      // Rollback temporary removal
      context.assignments.push(assigned);
    }

    console.error(`[Repair Engine] Exhausted repair strategies for ${failedSessionId}`);
    return false;
  }
}
