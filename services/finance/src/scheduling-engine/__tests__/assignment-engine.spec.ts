import { AssignmentEngine } from '../assignment-engine';
import { SolverContext, SolverSession, SolverTimeBlock, SolverRoom, SolverFaculty } from '../types';

describe('AssignmentEngine Integration', () => {
  let context: SolverContext;

  beforeEach(() => {
    context = {
      institutionId: 'inst-1',
      subjects: new Map(),
      faculty: new Map(),
      rooms: new Map(),
      timeBlocks: new Map(),
      sessionsToSchedule: [],
      assignments: [],
      facultyWorkload: new Map(),
    };

    // Mock Data
    const f1: SolverFaculty = { id: 'f1', name: 'Dr. John', departmentId: 'd1', maxWeeklyHours: 40 };
    context.faculty.set('f1', f1);

    const r1: SolverRoom = { id: 'r1', name: 'Room 101', capacity: 30, isLab: false, departmentId: null };
    const r2: SolverRoom = { id: 'r2', name: 'Room 102', capacity: 30, isLab: false, departmentId: null };
    context.rooms.set('r1', r1);
    context.rooms.set('r2', r2);

    const tb1: SolverTimeBlock = { id: 'tb1', dayOfWeek: 'MONDAY', startTime: '09:00', endTime: '10:00', isBreak: false, shiftId: 's1' };
    const tb2: SolverTimeBlock = { id: 'tb2', dayOfWeek: 'MONDAY', startTime: '10:00', endTime: '11:00', isBreak: false, shiftId: 's1' };
    context.timeBlocks.set('tb1', tb1);
    context.timeBlocks.set('tb2', tb2);
  });

  it('should successfully assign independent sessions without conflicts', () => {
    context.sessionsToSchedule = [
      { id: 's1', subjectId: 'sub1', facultyId: 'f1', courseId: 'c1', semesterId: 'sem1', sectionId: 'sec1', isLab: false, durationInBlocks: 1 },
      { id: 's2', subjectId: 'sub2', facultyId: 'f1', courseId: 'c1', semesterId: 'sem1', sectionId: 'sec1', isLab: false, durationInBlocks: 1 },
    ];

    const success = AssignmentEngine.solve(context);

    expect(success).toBe(true);
    expect(context.assignments.length).toBe(2);
    // Because they share the same faculty (f1), they must be in different timeblocks
    const tbAssigned = context.assignments.map(a => a.timeBlockId);
    expect(tbAssigned).toContain('tb1');
    expect(tbAssigned).toContain('tb2');
  });

  it('should fail gracefully if mathematically impossible', () => {
    // 3 sessions, but only 2 timeblocks available. They all share the same faculty.
    context.sessionsToSchedule = [
      { id: 's1', subjectId: 'sub1', facultyId: 'f1', courseId: 'c1', semesterId: 'sem1', sectionId: 'sec1', isLab: false, durationInBlocks: 1 },
      { id: 's2', subjectId: 'sub2', facultyId: 'f1', courseId: 'c1', semesterId: 'sem1', sectionId: 'sec1', isLab: false, durationInBlocks: 1 },
      { id: 's3', subjectId: 'sub3', facultyId: 'f1', courseId: 'c1', semesterId: 'sem1', sectionId: 'sec1', isLab: false, durationInBlocks: 1 },
    ];

    const success = AssignmentEngine.solve(context);

    expect(success).toBe(false);
    expect(context.assignments.length).toBe(0); // Backtracking should clear it out
    expect(context.sessionsToSchedule.length).toBe(3);
  });
});
