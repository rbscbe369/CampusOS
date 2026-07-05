import { PrismaClient } from '@campusos/database';
import { ConstraintLoader } from './constraint-loader';
import { AssignmentEngine } from './assignment-engine';
import { TimetablePublisher } from './publisher';
import { ScheduleOptimizer } from './schedule-optimizer';
import { DiagnosticReporter, DiagnosticReport } from './diagnostic-reporter';
import { RepairEngine } from './repair-engine';

export class EnterpriseTimetableSolver {
  constructor(private readonly prisma: PrismaClient) {}

  /**
   * Main entrypoint for the Enterprise Timetable CSP Solver.
   * Runs synchronously or asynchronously depending on load.
   */
  public async execute(institutionId: string, versionId: string): Promise<{ success: boolean; report: DiagnosticReport }> {
    const startTime = Date.now();
    console.log(`[Timetable Engine] Starting Solver for Institution ${institutionId} | Version ${versionId}`);

    // 1. Load Data Graph
    const loader = new ConstraintLoader(this.prisma);
    const context = await loader.loadContext(institutionId, versionId);
    
    console.log(`[Timetable Engine] Loaded Context: ${context.sessionsToSchedule.length} Sessions | ${context.faculty.size} Faculty | ${context.rooms.size} Rooms`);

    // 2. CSP Assignment (Backtracking & Forward Checking)
    let success = AssignmentEngine.solve(context);

    // 3. Repair Pass if unassigned sessions remain
    if (!success && context.sessionsToSchedule.length > 0) {
      console.warn(`[Timetable Engine] Invoking Repair Engine for ${context.sessionsToSchedule.length} stranded sessions...`);
      const strandedId = context.sessionsToSchedule[0].id;
      success = RepairEngine.attemptRepair(strandedId, context);
      
      // If repair succeeded, resume standard CSP for remaining
      if (success) {
        success = AssignmentEngine.solve(context);
      }
    }

    if (success) {
      console.log(`[Timetable Engine] Valid Schedule Found. Initiating Optimization Pass...`);
      
      // 4. Optimize Schedule
      ScheduleOptimizer.optimizePass(context);

      // 5. Publish to Database
      const publisher = new TimetablePublisher(this.prisma);
      await publisher.publishToDatabase(versionId, context, institutionId);
    } else {
      console.error(`[Timetable Engine] FAILED TO FIND VALID SCHEDULE. Mathematical Constraints too tight.`);
    }

    // 6. Generate Diagnostics
    const executionTimeMs = Date.now() - startTime;
    const report = DiagnosticReporter.generateReport(context, versionId, executionTimeMs);

    return { success, report };
  }
}