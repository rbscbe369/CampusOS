import { InvigilatorFaculty, ExamDutySlot, ScoredInvigilator } from './types';

export class ScoringEngine {
  /**
   * Evaluates Soft Constraints to score eligible candidates.
   */
  public static scoreCandidates(
    dutySlot: ExamDutySlot,
    candidates: InvigilatorFaculty[]
  ): ScoredInvigilator[] {
    return candidates.map(faculty => {
      let score = 1000;
      const ruleEvaluation: string[] = [];

      // 1. Workload Balancing (Most important soft constraint)
      // Exponential penalty for each duty they already have this week.
      const dutyPenalty = Math.pow(faculty.invigilationsThisWeek, 2) * 50;
      score -= dutyPenalty;
      if (faculty.invigilationsThisWeek === 0) {
        ruleEvaluation.push('Zero duties this week');
      }

      // 2. Same Building Preference
      if (faculty.buildingId && faculty.buildingId === dutySlot.buildingId) {
        score += 100;
        ruleEvaluation.push('Home Building Proximity');
      }

      return {
        faculty,
        score,
        ruleEvaluation
      };
    }).sort((a, b) => b.score - a.score); // Rank highest score first
  }
}
