import { CandidateGenerator } from '../candidate-generator';
import { SolverContext, SolverSession } from '../types';

describe('CandidateGenerator', () => {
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
  });

  it('should sort sessions using MRV (Labs first, then longer duration)', () => {
    const session1: SolverSession = {
      id: 's1', subjectId: 'sub1', facultyId: 'f1', courseId: 'c1', semesterId: 'sem1', sectionId: 'sec1',
      isLab: false, durationInBlocks: 1
    };
    const session2: SolverSession = {
      id: 's2', subjectId: 'sub2', facultyId: 'f2', courseId: 'c2', semesterId: 'sem1', sectionId: 'sec1',
      isLab: true, durationInBlocks: 2
    };
    const session3: SolverSession = {
      id: 's3', subjectId: 'sub3', facultyId: 'f3', courseId: 'c3', semesterId: 'sem1', sectionId: 'sec1',
      isLab: false, durationInBlocks: 2
    };

    context.sessionsToSchedule = [session1, session2, session3];

    const sorted = CandidateGenerator.orderSessionsByMRV(context);
    
    // session2 is Lab (Highest priority)
    // session3 has duration 2 (Second priority)
    // session1 has duration 1 (Lowest priority)
    expect(sorted[0].id).toBe('s2');
    expect(sorted[1].id).toBe('s3');
    expect(sorted[2].id).toBe('s1');
  });
});
