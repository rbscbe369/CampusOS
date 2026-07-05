import { AbsentSession, CandidateFaculty, ScoredCandidate, SubstitutionRuleWeights } from './types';

export class ScoringEngine {
  /**
   * Evaluates the eligible candidates against Soft Constraints and calculates
   * a weighted optimization score.
   */
  public static scoreCandidates(
    absentSession: AbsentSession,
    candidates: CandidateFaculty[],
    weights: SubstitutionRuleWeights
  ): ScoredCandidate[] {
    
    return candidates.map(candidate => {
      let score = 0;
      const rulesPassed: string[] = [];
      let reason = 'Available for assignment.';

      // 1. Same Department Soft Constraint
      if (candidate.departmentId === absentSession.departmentId) {
        score += weights.sameDepartment;
        rulesPassed.push('Matches Department');
      } else {
        // Severe penalty if cross-department (unless explicitly permitted, which we assume is allowed but undesirable)
        score -= 20; 
      }

      // 2. Idle Time Reduction (Are they already on campus teaching the block before or after?)
      // Simplistic ID check for demonstration. E.g., 'tb-3' is adjacent to 'tb-2' and 'tb-4'.
      const currentBlockIndex = parseInt(absentSession.timeBlockId.replace('tb-', ''), 10);
      const isAdjacent = candidate.assignedTimeBlocks.some(tb => {
        const tbIndex = parseInt(tb.replace('tb-', ''), 10);
        return Math.abs(tbIndex - currentBlockIndex) === 1;
      });

      if (isAdjacent) {
        score += weights.idleTimeReduction;
        rulesPassed.push('Reduces Idle Gaps');
      }

      // 3. Workload Balance (Favor under-utilized faculty)
      const utilizationRatio = candidate.currentWorkload / candidate.maxWorkload;
      if (utilizationRatio < 0.5) {
        score += weights.workloadBalance; // High bonus for very free faculty
        rulesPassed.push('Under-utilized Faculty');
      } else if (utilizationRatio > 0.8) {
        score -= (weights.workloadBalance / 2); // Penalty for heavily loaded faculty
      }

      // 4. Determine Reason String based on top contributing rule
      if (rulesPassed.length > 0) {
        reason = `Recommended due to: ${rulesPassed.join(', ')}`;
      }

      return {
        facultyId: candidate.id,
        name: candidate.name,
        score,
        ruleEvaluation: rulesPassed,
        reason,
        expectedWorkloadImpact: candidate.currentWorkload + 1
      };
    });
  }
}
