import { ExamSolverContext, ExamDiagnosticReport } from './types';
import { OptimizationEngine } from './optimization-engine';

export class DiagnosticReporter {
  public static generateReport(
    context: ExamSolverContext,
    executionTimeMs: number
  ): ExamDiagnosticReport {
    return {
      success: context.papersToSchedule.length === 0,
      totalPapers: context.assignments.length + context.papersToSchedule.length,
      assignedPapers: context.assignments.length,
      unassignedPapers: context.papersToSchedule.map(p => p.id),
      hardConstraintViolations: [],
      optimizationScore: OptimizationEngine.calculateScore(context),
      executionTimeMs
    };
  }
}
