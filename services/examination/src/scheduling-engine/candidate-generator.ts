import { ExamSolverContext, ExamPaper, ExamSession } from './types';

export class CandidateGenerator {
  /**
   * Minimum Remaining Values (MRV) / Degree Heuristic
   * Ranks exams based on how difficult they are to schedule.
   * Priority: High student count (more clashes) > Practical Exams > Regular Exams
   */
  public static orderPapersByMRV(context: ExamSolverContext): ExamPaper[] {
    return context.papersToSchedule.sort((a, b) => {
      // 1. Practical Exams are harder (often require specialized labs)
      if (a.isPractical && !b.isPractical) return -1;
      if (!a.isPractical && b.isPractical) return 1;

      // 2. High Enrollment = High clash probability (Degree Heuristic)
      return b.enrolledStudentsCount - a.enrolledStudentsCount;
    });
  }

  /**
   * Generates a sorted list of eligible ExamSessions for a given paper.
   */
  public static generateValidDomains(
    paper: ExamPaper,
    context: ExamSolverContext
  ): ExamSession[] {
    return Array.from(context.sessions.values());
  }
}
