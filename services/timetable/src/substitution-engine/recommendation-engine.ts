import { AbsentSession, CandidateFaculty, SubstitutionRecommendation, SubstitutionRuleWeights } from './types';
import { CandidateGenerator } from './candidate-generator';
import { ScoringEngine } from './scoring-engine';

export class RecommendationEngine {
  
  public static generateRankedRecommendations(
    absentSession: AbsentSession,
    allFaculty: CandidateFaculty[],
    weights: SubstitutionRuleWeights,
    maxResults: number = 3
  ): SubstitutionRecommendation {
    
    // 1. Enforce Hard Constraints
    const eligible = CandidateGenerator.getEligibleCandidates(absentSession, allFaculty);

    // 2. Evaluate Soft Constraints & Score
    const scored = ScoringEngine.scoreCandidates(absentSession, eligible, weights);

    // 3. Rank Engine (Sort Descending by Score)
    scored.sort((a, b) => b.score - a.score);

    // 4. Return Top N
    const topCandidates = scored.slice(0, maxResults);

    return {
      absentSessionId: absentSession.id,
      originalFacultyId: absentSession.originalFacultyId,
      subjectId: absentSession.subjectId,
      timeBlockId: absentSession.timeBlockId,
      roomId: absentSession.roomId,
      topCandidates
    };
  }
}
