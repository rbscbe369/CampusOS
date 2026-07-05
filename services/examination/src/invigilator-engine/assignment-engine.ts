import { InvigilatorContext } from './types';
import { CandidateGenerator } from './candidate-generator';
import { ScoringEngine } from './scoring-engine';

export class AssignmentEngine {
  public static solve(context: InvigilatorContext): boolean {
    // Greedily assign highest-ranked candidates to slots.
    // Unlike Exam Scheduling, Invigilator assignment rarely requires deep backtracking 
    // because the pool of teachers is typically much larger than the required slots, 
    // and the primary goal is workload distribution (Scoring), not strict spatial matrices.

    for (const slot of context.dutySlots) {
      const eligible = CandidateGenerator.getEligibleCandidates(slot, context.facultyPool.values());
      const ranked = ScoringEngine.scoreCandidates(slot, eligible);

      if (ranked.length === 0) {
        console.error(`[Invigilator Engine] No eligible faculty found for slot: ${slot.id}`);
        return false;
      }

      // Assign Primary Invigilator
      const primaryCandidate = ranked[0].faculty;
      context.assignments.push({
        facultyId: primaryCandidate.id,
        dutySlotId: slot.id,
        role: 'INVIGILATOR'
      });
      primaryCandidate.assignedTimeBlocks.push(slot.timeBlockId); // Mark busy
      primaryCandidate.invigilationsThisWeek += 1;

      // Assign Reserve Invigilator if required
      if (slot.requiresReserve && ranked.length > 1) {
        const reserveCandidate = ranked[1].faculty;
        context.assignments.push({
          facultyId: reserveCandidate.id,
          dutySlotId: slot.id,
          role: 'RESERVE'
        });
        reserveCandidate.assignedTimeBlocks.push(slot.timeBlockId);
        reserveCandidate.invigilationsThisWeek += 1; // Reserves are still 'on duty'
      }
    }

    return true;
  }
}
