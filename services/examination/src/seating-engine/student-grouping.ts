import { ExamStudent } from './types';

export class StudentGroupingEngine {
  /**
   * Sorts and buckets students by Department to allow easy alternating assignments.
   */
  public static groupStudentsByDepartment(students: ExamStudent[]): Map<string, ExamStudent[]> {
    const buckets = new Map<string, ExamStudent[]>();

    for (const student of students) {
      if (!buckets.has(student.departmentId)) {
        buckets.set(student.departmentId, []);
      }
      buckets.get(student.departmentId)!.push(student);
    }

    // Sort students inside each bucket by roll number sequentially
    for (const [deptId, studentList] of buckets.entries()) {
      buckets.set(
        deptId, 
        studentList.sort((a, b) => a.rollNumber - b.rollNumber)
      );
    }

    return buckets;
  }

  /**
   * Yields students in a Round-Robin fashion across departments.
   * This naturally satisfies the "Alternate Departments" soft constraint efficiently.
   */
  public static flattenBucketsRoundRobin(buckets: Map<string, ExamStudent[]>): ExamStudent[] {
    const result: ExamStudent[] = [];
    const keys = Array.from(buckets.keys());
    
    let studentsRemaining = true;
    while (studentsRemaining) {
      studentsRemaining = false;
      for (const key of keys) {
        const bucket = buckets.get(key);
        if (bucket && bucket.length > 0) {
          result.push(bucket.shift()!); // pop from front
          studentsRemaining = true;
        }
      }
    }

    return result;
  }
}
