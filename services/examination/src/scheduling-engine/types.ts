export interface ExamSession {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  type: string; // MORNING | AFTERNOON
}

export interface ExamPaper {
  id: string;
  subjectId: string;
  courseId: string;
  semesterId: string;
  durationMinutes: number;
  enrolledStudentsCount: number;
  isPractical: boolean;
}

export interface ExamAssignment {
  paperId: string;
  sessionId: string;
}

export interface ExamSolverContext {
  institutionId: string;
  versionId: string;
  sessions: Map<string, ExamSession>;
  papersToSchedule: ExamPaper[];
  assignments: ExamAssignment[];
  
  // Student Clash Matrix: paperId -> Set<studentId>
  // This allows O(1) detection of overlapping student enrollments
  paperEnrollments: Map<string, Set<string>>;
}

export interface ExamDiagnosticReport {
  success: boolean;
  totalPapers: number;
  assignedPapers: number;
  unassignedPapers: string[];
  hardConstraintViolations: string[];
  optimizationScore: number;
  executionTimeMs: number;
}
