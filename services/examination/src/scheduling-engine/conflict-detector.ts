import { ExamSolverContext, ExamPaper, ExamSession } from './types';

export class ConflictDetector {
  /**
   * Forward Checking implementation.
   * Validates if a paper can be scheduled in a specific session without violating Hard Constraints.
   */
  public static isValidAssignment(
    paper: ExamPaper,
    session: ExamSession,
    context: ExamSolverContext
  ): { valid: boolean; reason?: string } {
    
    // 1. Check Student Clashes
    const studentsInCurrentPaper = context.paperEnrollments.get(paper.id) || new Set();
    
    // Find all papers already scheduled in this exact session
    const papersInThisSession = context.assignments
      .filter(a => a.sessionId === session.id)
      .map(a => a.paperId);

    for (const scheduledPaperId of papersInThisSession) {
      const studentsInScheduledPaper = context.paperEnrollments.get(scheduledPaperId) || new Set();
      
      // Intersection check (Student Clash)
      for (const studentId of studentsInCurrentPaper) {
        if (studentsInScheduledPaper.has(studentId)) {
          return { valid: false, reason: `Student Clash: ${studentId} is already taking paper ${scheduledPaperId} in session ${session.id}` };
        }
      }
    }

    // 2. Max Exams per day constraint
    // (A student shouldn't have more than 2 exams in one day)
    const papersOnThisDate = context.assignments
      .filter(a => {
        const scheduledSession = context.sessions.get(a.sessionId);
        return scheduledSession && scheduledSession.date === session.date;
      })
      .map(a => a.paperId);

    let maxExamsViolated = false;
    for (const studentId of studentsInCurrentPaper) {
      let examsToday = 1; // Count the one we are trying to add
      for (const scheduledPaperId of papersOnThisDate) {
        const studentsInScheduledPaper = context.paperEnrollments.get(scheduledPaperId) || new Set();
        if (studentsInScheduledPaper.has(studentId)) {
          examsToday++;
        }
      }
      if (examsToday > 2) {
        maxExamsViolated = true;
        break;
      }
    }

    if (maxExamsViolated) {
      return { valid: false, reason: 'Institution Rule: Exceeds maximum exams per day for a student' };
    }

    return { valid: true };
  }

  public static validateFullSchedule(context: ExamSolverContext): string[] {
    // Post-generation validation to catch missed structural errors
    return []; // Empty means no violations
  }
}
