import { EnterpriseSeatingSolver, ExamStudent, SeatingRules } from '../index';

describe('Examination Seating Spatial Solver', () => {
  
  it('should perfectly interleave students from different departments to satisfy alternating rules', () => {
    // Generate 4 students in CS, 4 students in Math
    const students: ExamStudent[] = [
      { id: 'cs1', name: 'CS 1', departmentId: 'CS', rollNumber: 101, paperId: 'p1' },
      { id: 'cs2', name: 'CS 2', departmentId: 'CS', rollNumber: 102, paperId: 'p1' },
      { id: 'cs3', name: 'CS 3', departmentId: 'CS', rollNumber: 103, paperId: 'p1' },
      { id: 'cs4', name: 'CS 4', departmentId: 'CS', rollNumber: 104, paperId: 'p1' },
      
      { id: 'math1', name: 'Math 1', departmentId: 'MATH', rollNumber: 201, paperId: 'p2' },
      { id: 'math2', name: 'Math 2', departmentId: 'MATH', rollNumber: 202, paperId: 'p2' },
      { id: 'math3', name: 'Math 3', departmentId: 'MATH', rollNumber: 203, paperId: 'p2' },
      { id: 'math4', name: 'Math 4', departmentId: 'MATH', rollNumber: 204, paperId: 'p2' },
    ];

    const rules: SeatingRules = {
      preventConsecutiveRollNumbers: true,
      alternateDepartments: true,
      leaveEmptySeats: 0
    };

    const result = EnterpriseSeatingSolver.execute('inst-1', 'session-1', students, rules);
    
    // Total students = 8. They should fit easily in the 9-seat Hall-A.
    expect(result.unallocatedStudents.length).toBe(0);

    const hallA = result.halls[0];

    // Check Row 0 spatial coloring
    // Due to Round Robin sorting, CS and Math should alternate perfectly.
    // [CS1, Math1, CS2]
    expect(hallA.seats[0][0].departmentId).toBe('CS');
    expect(hallA.seats[0][1].departmentId).toBe('MATH');
    expect(hallA.seats[0][2].departmentId).toBe('CS');
    
    // Row 1
    // [Math2, CS3, Math3]
    expect(hallA.seats[1][0].departmentId).toBe('MATH');
    expect(hallA.seats[1][1].departmentId).toBe('CS');
    expect(hallA.seats[1][2].departmentId).toBe('MATH');
  });

  it('should throw an error if capacity is insufficient', () => {
    // 20 students, but default mock generates 18 seats (2 halls of 3x3)
    const students: ExamStudent[] = Array.from({ length: 20 }, (_, i) => ({
      id: `s${i}`, name: `Student ${i}`, departmentId: 'CS', rollNumber: i, paperId: 'p1'
    }));

    const rules: SeatingRules = {
      preventConsecutiveRollNumbers: false,
      alternateDepartments: false,
      leaveEmptySeats: 0
    };

    expect(() => {
      EnterpriseSeatingSolver.execute('inst-1', 'session-1', students, rules);
    }).toThrow("CRITICAL FAILURE: Total seating capacity is less than enrolled students.");
  });
});
