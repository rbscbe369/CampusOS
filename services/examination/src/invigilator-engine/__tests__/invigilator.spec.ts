import { EnterpriseInvigilatorSolver, InvigilatorFaculty, ExamDutySlot } from '../index';

describe('Enterprise Invigilator Solver', () => {
  it('should balance workload by choosing the faculty with zero duties', () => {
    const facultyList: InvigilatorFaculty[] = [
      { id: 'f1', name: 'Dr. Busy', departmentId: 'CS', buildingId: 'B1', assignedTimeBlocks: [], invigilationsThisWeek: 5, onLeave: false, maxWeeklyDuties: 10 },
      { id: 'f2', name: 'Dr. Free', departmentId: 'CS', buildingId: 'B1', assignedTimeBlocks: [], invigilationsThisWeek: 0, onLeave: false, maxWeeklyDuties: 10 }
    ];

    const slots: ExamDutySlot[] = [
      { id: 'slot-1', sessionId: 's1', timeBlockId: 'tb-1', hallId: 'h1', buildingId: 'B1', requiresReserve: false }
    ];

    const context = EnterpriseInvigilatorSolver.execute('inst-1', 'v1', facultyList, slots);

    expect(context.assignments.length).toBe(1);
    
    // Dr. Free should be chosen because workload balancing heavily penalizes Dr. Busy (5 duties)
    expect(context.assignments[0].facultyId).toBe('f2');
  });

  it('should prevent assigning faculty on leave', () => {
    const facultyList: InvigilatorFaculty[] = [
      { id: 'f1', name: 'Dr. OnLeave', departmentId: 'CS', buildingId: 'B1', assignedTimeBlocks: [], invigilationsThisWeek: 0, onLeave: true, maxWeeklyDuties: 10 },
      { id: 'f2', name: 'Dr. Available', departmentId: 'CS', buildingId: 'B1', assignedTimeBlocks: [], invigilationsThisWeek: 0, onLeave: false, maxWeeklyDuties: 10 }
    ];

    const slots: ExamDutySlot[] = [
      { id: 'slot-1', sessionId: 's1', timeBlockId: 'tb-1', hallId: 'h1', buildingId: 'B1', requiresReserve: false }
    ];

    const context = EnterpriseInvigilatorSolver.execute('inst-1', 'v1', facultyList, slots);
    expect(context.assignments[0].facultyId).toBe('f2');
  });
});
