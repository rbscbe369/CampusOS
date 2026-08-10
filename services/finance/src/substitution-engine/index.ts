import { RecommendationEngine } from './recommendation-engine';
import { AbsentSession, CandidateFaculty, SubstitutionRecommendation, SubstitutionRuleWeights } from './types';

export class EnterpriseSubstitutionSolver {
  /**
   * Main entry point for resolving a batch of absent sessions.
   * Processes each absent session sequentially.
   */
  public static executeBulk(
    absentSessions: AbsentSession[],
    allFaculty: CandidateFaculty[],
    weights: SubstitutionRuleWeights
  ): SubstitutionRecommendation[] {
    
    const recommendations: SubstitutionRecommendation[] = [];

    // Deep copy faculty to track state changes during bulk generation
    const currentFacultyState = JSON.parse(JSON.stringify(allFaculty)) as CandidateFaculty[];

    for (const session of absentSessions) {
      console.log(`[Substitution Engine] Processing replacement for Faculty ${session.originalFacultyId} at ${session.timeBlockId}`);

      const recommendation = RecommendationEngine.generateRankedRecommendations(
        session,
        currentFacultyState,
        weights,
        5 // Return top 5
      );

      recommendations.push(recommendation);

      // Simulation: If Auto-Assign is enabled, we theoretically assign the top candidate
      // immediately so the next iteration of the loop knows they are now busy.
      if (recommendation.topCandidates.length > 0) {
        const top = recommendation.topCandidates[0];
        const assignedFaculty = currentFacultyState.find(f => f.id === top.facultyId);
        if (assignedFaculty) {
          assignedFaculty.assignedTimeBlocks.push(session.timeBlockId);
          assignedFaculty.currentWorkload += 1;
        }
      }
    }

    return recommendations;
  }
}

export * from './types';
export * from './candidate-generator';
export * from './scoring-engine';
export * from './recommendation-engine';
