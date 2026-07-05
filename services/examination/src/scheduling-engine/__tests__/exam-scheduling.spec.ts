import { AssignmentEngine } from '../assignment-engine';
import { ExamSolverContext, ExamPaper, ExamSession } from '../types';

describe('Examination Scheduling CSP Engine', () => {
  let context: ExamSolverContext;

  beforeEach(() => {
    context = {
      institutionId: 'inst-1',
      versionId: 'v1',
      sessions: new Map(),
      papersToSchedule: [],
      assignments: [],
      paperEnrollments: new Map()
    };

    // Sessions
    const s1: ExamSession = { id: 'session-1', date: '2026-08-01', startTime: '09:00', endTime: '12:00', type: 'MORNING' };
    const s2: ExamSession = { id: 'session-2', date: '2026-08-01', startTime: '14:00', endTime: '17:00', type: 'AFTERNOON' };
    context.sessions.set('session-1', s1);
    context.sessions.set('session-2', s2);

    // Enrollments
    context.paperEnrollments.set('paper-math', new Set(['studentA', 'studentB']));
    context.paperEnrollments.set('paper-physics', new Set(['studentB', 'studentC']));
  });

  it('should prevent student clashes in the same session', () => {
    context.papersToSchedule = [
      { id: 'paper-math', subjectId: 'math', courseId: 'c1', semesterId: 'sem1', durationMinutes: 180, enrolledStudentsCount: 2, isPractical: false },
      { id: 'paper-physics', subjectId: 'phys', courseId: 'c1', semesterId: 'sem1', durationMinutes: 180, enrolledStudentsCount: 2, isPractical: false }
    ];

    const success = AssignmentEngine.solve(context);
    expect(success).toBe(true);

    // studentB is in both Math and Physics.
    // They must be scheduled in different sessions.
    const mathAssignment = context.assignments.find(a => a.paperId === 'paper-math');
    const physAssignment = context.assignments.find(a => a.paperId === 'paper-physics');
    
    expect(mathAssignment?.sessionId).not.toBe(physAssignment?.sessionId);
  });
});
