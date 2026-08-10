import { SolverContext } from './types';
import { ConflictDetector } from './conflict-detector';
import { ScheduleOptimizer } from './schedule-optimizer';

export interface DiagnosticReport {
  institutionId: string;
  versionId: string;
  success: boolean;
  totalRequiredSessions: number;
  successfullyAssigned: number;
  unassignedSessions: string[];
  hardConstraintViolations: string[];
  optimizationScore: number;
  executionTimeMs: number;
}

export class DiagnosticReporter {
  public static generateReport(
    context: SolverContext,
    versionId: string,
    executionTimeMs: number
  ): DiagnosticReport {
    
    const hardViolations = ConflictDetector.validateFullSchedule(context);
    
    const report: DiagnosticReport = {
      institutionId: context.institutionId,
      versionId,
      success: context.sessionsToSchedule.length === 0 && hardViolations.length === 0,
      totalRequiredSessions: context.assignments.length + context.sessionsToSchedule.length,
      successfullyAssigned: context.assignments.length,
      unassignedSessions: context.sessionsToSchedule.map(s => s.id),
      hardConstraintViolations: hardViolations,
      optimizationScore: ScheduleOptimizer.calculateOptimizationScore(context),
      executionTimeMs
    };

    console.log(`[Diagnostic Reporter] Generated Report for Version ${versionId}:`, JSON.stringify(report, null, 2));
    
    return report;
  }
}
