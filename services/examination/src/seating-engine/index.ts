import { SeatingContext, ExamStudent, SeatingRules } from './types';
import { HallGenerator } from './hall-generator';
import { StudentGroupingEngine } from './student-grouping';
import { SeatAllocationEngine } from './seat-allocation-engine';
import { RepairEngine } from './repair-engine';

export class EnterpriseSeatingSolver {
  
  public static execute(
    institutionId: string, 
    sessionId: string,
    rawStudents: ExamStudent[],
    rules: SeatingRules
  ): SeatingContext {
    const startTime = Date.now();
    console.log(`[Seating Engine] Starting Execution for Session ${sessionId} with ${rawStudents.length} students`);

    // 1. Group & Sort Students (Round Robin)
    const buckets = StudentGroupingEngine.groupStudentsByDepartment(rawStudents);
    const roundRobinQueue = StudentGroupingEngine.flattenBucketsRoundRobin(buckets);

    // 2. Generate Halls (Mocking 2 halls of 3x3 for demo purposes)
    const halls = [
      HallGenerator.generateGrid('hall-A', 'Main Hall', 9, 3),
      HallGenerator.generateGrid('hall-B', 'Secondary Hall', 9, 3)
    ];

    const context: SeatingContext = {
      institutionId,
      sessionId,
      unallocatedStudents: roundRobinQueue,
      halls,
      rules
    };

    // 3. Validate Global Capacity
    if (!HallGenerator.validateTotalCapacity(halls, rawStudents.length)) {
      throw new Error("CRITICAL FAILURE: Total seating capacity is less than enrolled students.");
    }

    // 4. Graph Traversal Allocation
    let success = SeatAllocationEngine.solve(context);

    // 5. Repair if stranded
    if (!success) {
      success = RepairEngine.attemptRepair(context);
    }

    if (success) {
      console.log(`[Seating Engine] Success! All students spatially allocated in ${Date.now() - startTime}ms`);
    } else {
      console.error(`[Seating Engine] FAILURE: Unable to satisfy spatial constraints for all students.`);
    }

    return context;
  }
}

export * from './types';