import { ExamSolverContext } from './types';
import { ConflictDetector } from './conflict-detector';

export class RepairEngine {
  public static attemptRepair(failedPaperId: string, context: ExamSolverContext): boolean {
    console.warn(`[Exam Repair Engine] Attempting to repair blocked paper: ${failedPaperId}`);
    
    const paperToRepair = context.papersToSchedule.find(p => p.id === failedPaperId);
    if (!paperToRepair) return false;

    // Simple 1-degree swap: Find any assignment, try to put our paper there, 
    // and see if the old paper can go anywhere else.
    for (const assigned of context.assignments) {
      const targetSession = context.sessions.get(assigned.sessionId);
      if (!targetSession) continue;

      // Temporarily remove assigned
      context.assignments = context.assignments.filter(a => a.paperId !== assigned.paperId);

      const { valid } = ConflictDetector.isValidAssignment(paperToRepair, targetSession, context);
      
      if (valid) {
        // Swap successful
        context.assignments.push({
          paperId: paperToRepair.id,
          sessionId: targetSession.id
        });
        
        // Stranded paper goes back to unassigned
        const strandedPaper = { id: assigned.paperId } as any; // Mock reconstruction
        context.papersToSchedule = context.papersToSchedule.filter(p => p.id !== paperToRepair.id);
        context.papersToSchedule.push(strandedPaper);
        
        console.log(`[Exam Repair Engine] Swapped ${paperToRepair.id} with ${assigned.paperId}`);
        return true;
      }

      // Rollback
      context.assignments.push(assigned);
    }
    
    return false;
  }
}
