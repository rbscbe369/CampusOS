export interface SeatNode {
  id: string; // e.g., 'hall-1-row1-col1'
  x: number; // Row index
  y: number; // Col index
  hallId: string;
  isBlocked: boolean; // e.g. reserved or broken seat
  
  // Assigned Student
  studentId: string | null;
  departmentId: string | null;
  rollNumber: number | null;
}

export interface SeatingGrid {
  hallId: string;
  name: string;
  rows: number;
  columns: number;
  seats: SeatNode[][]; // 2D array matrix
}

export interface ExamStudent {
  id: string;
  name: string;
  departmentId: string;
  rollNumber: number;
  paperId: string;
}

export interface SeatingRules {
  preventConsecutiveRollNumbers: boolean;
  alternateDepartments: boolean;
  leaveEmptySeats: number;
}

export interface SeatingContext {
  institutionId: string;
  sessionId: string;
  
  unallocatedStudents: ExamStudent[];
  halls: SeatingGrid[];
  
  rules: SeatingRules;
}
