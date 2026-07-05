import { PrismaClient } from '@campusos/database';
import { ExamLoader } from './exam-loader';
import { AssignmentEngine } from './assignment-engine';
import { RepairEngine } from './repair-engine';
import { OptimizationEngine } from './optimization-engine';
import { ExamPublisher } from './publisher';
import { DiagnosticReporter, ExamDiagnosticReport } from './diagnostic-reporter';

export class EnterpriseExamScheduler {
  constructor(private readonly prisma: PrismaClient) {}

  public async execute(institutionId: string, versionId: string): Promise<{ success: boolean; report: ExamDiagnosticReport }> {
    const startTime = Date.now();
    console.log(`[Exam Scheduler] Starting Exam Engine for Institution ${institutionId} | Version ${versionId}`);

    // 1. Load Data & Matrices
    const loader = new ExamLoader(this.prisma);
    const context = await loader.loadContext(institutionId, versionId);

    // 2. Core CSP
    let success = AssignmentEngine.solve(context);

    // 3. Repair if blocked
    if (!success && context.papersToSchedule.length > 0) {
      console.warn(`[Exam Scheduler] Backtracking failed. Entering Repair Engine...`);
      success = RepairEngine.attemptRepair(context.papersToSchedule[0].id, context);
      if (success) {
        success = AssignmentEngine.solve(context); // Resume
      }
    }

    if (success) {
      // 4. Optimize Soft Constraints
      OptimizationEngine.optimizePass(context);

      // 5. Publish
      const publisher = new ExamPublisher(this.prisma);
      await publisher.publishToDatabase(context);
    } else {
      console.error(`[Exam Scheduler] MATHEMATICAL FAILURE: Unresolvable Student Clashes detected.`);
    }

    const report = DiagnosticReporter.generateReport(context, Date.now() - startTime);
    return { success, report };
  }
}
