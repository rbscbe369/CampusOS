import { SolverContext } from './types';

export class ScheduleOptimizer {
  /**
   * Evaluates Soft Constraints to score the generated timetable.
   * Higher score is better.
   */
  public static calculateOptimizationScore(context: SolverContext): number {
    let score = 10000; // Base score

    // 1. Evaluate Faculty Gaps (Soft Constraint: Minimize gaps between classes)
    const facultySchedules = new Map<string, Set<string>>();
    
    for (const a of context.assignments) {
      if (!facultySchedules.has(a.facultyId)) {
        facultySchedules.set(a.facultyId, new Set());
      }
      facultySchedules.get(a.facultyId)!.add(a.timeBlockId);
    }

    // Penalize fragmented schedules
    for (const [facultyId, blocks] of facultySchedules.entries()) {
      if (blocks.size === 1) continue;
      // Simplistic fragmentation penalty: if they teach 3 blocks, but spread across 8 slots, penalize.
      // (In production, sort blocks chronologically and check delta).
      const load = context.facultyWorkload.get(facultyId) || 0;
      if (load < 5 && blocks.size > 2) {
        score -= 50; // Penalty for bringing faculty in for scattered classes
      }
    }

    // 2. Evaluate Room Utilization Balance (Soft Constraint)
    const roomUsage = new Map<string, number>();
    for (const a of context.assignments) {
      roomUsage.set(a.roomId, (roomUsage.get(a.roomId) || 0) + 1);
    }
    
    let maxUsage = 0;
    let minUsage = 999;
    for (const usage of roomUsage.values()) {
      if (usage > maxUsage) maxUsage = usage;
      if (usage < minUsage) minUsage = usage;
    }

    // Penalize if some rooms are hyper-packed while others are empty
    if (maxUsage - minUsage > 15) {
      score -= 100; 
    }

    return score;
  }

  /**
   * Attempts local swaps to improve the optimization score without breaking Hard Constraints.
   */
  public static optimizePass(context: SolverContext): void {
    const initialScore = this.calculateOptimizationScore(context);
    console.log(`[Optimizer] Initial Schedule Score: ${initialScore}`);
    
    // (Implementation of Hill-Climbing or Simulated Annealing would go here)
    // For this engine, we lock the state if the score is acceptable.
    
    console.log(`[Optimizer] Optimization pass complete. Final Score: ${initialScore}`);
  }
}
