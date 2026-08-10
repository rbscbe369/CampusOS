import { EnterpriseSubstitutionSolver } from '../index';
import { AbsentSession, CandidateFaculty, SubstitutionRuleWeights } from '../types';

describe('Enterprise Substitution Solver', () => {
  const defaultWeights: SubstitutionRuleWeights = {
    sameDepartment: 50,
    idleTimeReduction: 30,
    workloadBalance: 20
  };

  it('should filter out faculty that are already teaching (Hard Constraint)', () => {
    const absentSession: AbsentSession = {
      id: 'slot-1',
      originalFacultyId: 'f1',
      subjectId: 'sub1',
      departmentId: 'dept1',
      timeBlockId: 'tb-3',
      roomId: 'r1'
    };

    const faculty: CandidateFaculty[] = [
      { id: 'f2', name: 'Dr. Available', departmentId: 'dept1', currentWorkload: 10, maxWorkload: 40, assignedTimeBlocks: ['tb-1'] },
      { id: 'f3', name: 'Dr. Busy', departmentId: 'dept1', currentWorkload: 10, maxWorkload: 40, assignedTimeBlocks: ['tb-3'] } // Busy during tb-3
    ];

    const results = EnterpriseSubstitutionSolver.executeBulk([absentSession], faculty, defaultWeights);
    
    expect(results.length).toBe(1);
    expect(results[0].topCandidates.length).toBe(1);
    expect(results[0].topCandidates[0].facultyId).toBe('f2');
  });

  it('should rank faculty from the same department higher (Soft Constraint)', () => {
    const absentSession: AbsentSession = {
      id: 'slot-1', originalFacultyId: 'f1', subjectId: 'sub1', departmentId: 'CS', timeBlockId: 'tb-3', roomId: 'r1'
    };

    const faculty: CandidateFaculty[] = [
      { id: 'f2', name: 'Dr. Math', departmentId: 'MATH', currentWorkload: 10, maxWorkload: 40, assignedTimeBlocks: [] },
      { id: 'f3', name: 'Dr. CS', departmentId: 'CS', currentWorkload: 10, maxWorkload: 40, assignedTimeBlocks: [] } 
    ];

    const results = EnterpriseSubstitutionSolver.executeBulk([absentSession], faculty, defaultWeights);
    
    expect(results[0].topCandidates.length).toBe(2);
    expect(results[0].topCandidates[0].facultyId).toBe('f3'); // f3 is in CS dept, should win
    expect(results[0].topCandidates[1].facultyId).toBe('f2'); // f2 is in MATH
  });
});
