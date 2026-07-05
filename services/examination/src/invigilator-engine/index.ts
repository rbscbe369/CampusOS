import { InvigilatorContext, InvigilatorFaculty, ExamDutySlot } from './types';
import { AssignmentEngine } from './assignment-engine';
import { RepairEngine } from './repair-engine';

export class EnterpriseInvigilatorSolver {
  public static execute(
    institutionId: string,
    versionId: string,
    facultyList: InvigilatorFaculty[],
    dutySlots: ExamDutySlot[]
  ): InvigilatorContext {
    const startTime = Date.now();
    console.log(`[Invigilator Engine] Starting execution for ${dutySlots.length} slots`);

    const context: InvigilatorContext = {
      institutionId,
      versionId,
      dutySlots,
      facultyPool: new Map(),
      assignments: []
    };

    facultyList.forEach(f => context.facultyPool.set(f.id, f));

    let success = AssignmentEngine.solve(context);

    if (!success) {
      const repaired = RepairEngine.attemptRepair(context);
      if (repaired) {
        success = AssignmentEngine.solve(context);
      }
    }

    if (success) {
      console.log(`[Invigilator Engine] Successfully allocated in ${Date.now() - startTime}ms`);
    } else {
      console.error(`[Invigilator Engine] CRITICAL FAILURE. Unable to fill all duty slots even after repair.`);
    }

    return context;
  }
}

export * from './types';