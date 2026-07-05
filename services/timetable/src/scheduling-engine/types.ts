export interface SolverSubject {
  id: string;
  name: string;
  weeklyHours: number;
  isLab: boolean;
  requiredRoomCapacity: number;
  departmentId: string;
}

export interface SolverFaculty {
  id: string;
  name: string;
  departmentId: string;
  maxWeeklyHours: number;
}

export interface SolverRoom {
  id: string;
  name: string;
  capacity: number;
  isLab: boolean;
  departmentId: string | null;
}

export interface SolverTimeBlock {
  id: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  isBreak: boolean;
  shiftId: string;
}

export interface SolverSession {
  id: string; // e.g., 'MATH-101-session-1'
  subjectId: string;
  facultyId: string;
  courseId: string;
  semesterId: string;
  sectionId: string;
  isLab: boolean;
  durationInBlocks: number; // usually 1, but labs might be 2 or 3
}

export interface TimetableAssignment {
  sessionId: string;
  subjectId: string;
  facultyId: string;
  roomId: string;
  timeBlockId: string;
  dayOfWeek: string;
  courseId: string;
  semesterId: string;
  sectionId: string;
}

export interface SolverContext {
  institutionId: string;
  subjects: Map<string, SolverSubject>;
  faculty: Map<string, SolverFaculty>;
  rooms: Map<string, SolverRoom>;
  timeBlocks: Map<string, SolverTimeBlock>;
  sessionsToSchedule: SolverSession[];
  assignments: TimetableAssignment[];
  facultyWorkload: Map<string, number>; // track current hours
}
