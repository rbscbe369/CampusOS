import { InvigilatorContext } from './types';

export class RepairEngine {
  /**
   * If AssignmentEngine fails (e.g. strict maxWeeklyDuties caused a shortage),
   * this attempts to relax rules to force a solution.
   */
  public static attemptRepair(context: InvigilatorContext): boolean {
    console.warn(`[Invigilator Repair Engine] Insufficient eligible faculty. Relaxing Max Duty limit...`);
    
    // Repair Strategy: Increase everyone's maxWeeklyDuties by 2 to overcome the shortage.
    for (const faculty of context.facultyPool.values()) {
      faculty.maxWeeklyDuties += 2;
    }

    // After relaxing constraints, the caller will re-run AssignmentEngine.solve()
    return true;
  }
}
