export interface AbsentSession {
  id: string; // The TimetableSlot ID
  originalFacultyId: string;
  subjectId: string;
  departmentId: string;
  timeBlockId: string;
  roomId: string;
}

export interface CandidateFaculty {
  id: string;
  name: string;
  departmentId: string;
  currentWorkload: number;
  maxWorkload: number;
  assignedTimeBlocks: string[]; // TimeBlocks they are already teaching today
}

export interface SubstitutionRuleWeights {
  sameDepartment: number; // e.g. 50
  idleTimeReduction: number; // e.g. 30
  workloadBalance: number; // e.g. 20
}

export interface ScoredCandidate {
  facultyId: string;
  name: string;
  score: number;
  ruleEvaluation: string[];
  reason: string;
  expectedWorkloadImpact: number;
}

export interface SubstitutionRecommendation {
  absentSessionId: string;
  originalFacultyId: string;
  subjectId: string;
  timeBlockId: string;
  roomId: string;
  topCandidates: ScoredCandidate[];
}
