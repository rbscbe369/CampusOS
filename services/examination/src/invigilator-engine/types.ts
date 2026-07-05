export interface InvigilatorFaculty {
  id: string;
  name: string;
  departmentId: string;
  buildingId: string | null;
  assignedTimeBlocks: string[]; // Scheduled regular classes
  invigilationsThisWeek: number; // For workload balancing
  onLeave: boolean;
  maxWeeklyDuties: number;
}

export interface ExamDutySlot {
  id: string; // E.g., 'hall-1-morning'
  sessionId: string;
  timeBlockId: string;
  hallId: string;
  buildingId: string;
  requiresReserve: boolean;
}

export interface InvigilatorAssignment {
  facultyId: string;
  dutySlotId: string;
  role: 'CHIEF' | 'INVIGILATOR' | 'RESERVE';
}

export interface ScoredInvigilator {
  faculty: InvigilatorFaculty;
  score: number;
  ruleEvaluation: string[];
}

export interface InvigilatorContext {
  institutionId: string;
  versionId: string;
  dutySlots: ExamDutySlot[];
  facultyPool: Map<string, InvigilatorFaculty>;
  assignments: InvigilatorAssignment[];
}
