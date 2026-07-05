import { ExamSolverContext, ExamAssignment } from './types';
import { CandidateGenerator } from './candidate-generator';
import { ConflictDetector } from './conflict-detector';

export class AssignmentEngine {
  /**
   * Core CSP Backtracking Loop.
   */
  public static solve(context: ExamSolverContext): boolean {
    if (context.papersToSchedule.length === 0) {
      return true;
    }

    // Select MRV variable
    const orderedPapers = CandidateGenerator.orderPapersByMRV(context);
    const currentPaper = orderedPapers[0];
    
    context.papersToSchedule = context.papersToSchedule.filter(p => p.id !== currentPaper.id);

    // LCV Domain generation
    const validDomains = CandidateGenerator.generateValidDomains(currentPaper, context);

    for (const session of validDomains) {
      const { valid } = ConflictDetector.isValidAssignment(currentPaper, session, context);
      
      if (valid) {
        const assignment: ExamAssignment = {
          paperId: currentPaper.id,
          sessionId: session.id
        };
        
        context.assignments.push(assignment);

        if (this.solve(context)) {
          return true; // Deep success
        }

        // Backtrack
        context.assignments.pop();
      }
    }

    // Complete Branch Failure
    context.papersToSchedule.push(currentPaper);
    return false;
  }
}
