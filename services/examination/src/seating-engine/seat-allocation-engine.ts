import { SeatingContext, SeatNode, ExamStudent } from './types';

export class SeatAllocationEngine {
  
  public static solve(context: SeatingContext): boolean {
    // We already have context.unallocatedStudents sorted via StudentGroupingEngine Round-Robin.
    
    for (const hall of context.halls) {
      // Linear Snake Traversal of the Grid
      for (let r = 0; r < hall.rows; r++) {
        for (let c = 0; c < hall.columns; c++) {
          const seat = hall.seats[r][c];

          if (seat.isBlocked || seat.studentId) continue;
          
          if (context.unallocatedStudents.length === 0) {
            return true; // All seated!
          }

          // Try to seat the next optimal student
          const studentSeated = this.attemptSeating(seat, hall.seats, context);
          
          if (!studentSeated) {
            // Could not place ANY student here without violating rules.
            // Leave seat empty (isBlocked = true) and move to next seat.
            seat.isBlocked = true;
          }
        }
      }
    }

    return context.unallocatedStudents.length === 0;
  }

  private static attemptSeating(seat: SeatNode, grid: SeatNode[][], context: SeatingContext): boolean {
    // Find the first student in the queue that satisfies spatial constraints
    for (let i = 0; i < context.unallocatedStudents.length; i++) {
      const candidate = context.unallocatedStudents[i];

      if (this.isSpatiallyValid(candidate, seat, grid, context)) {
        // Assign!
        seat.studentId = candidate.id;
        seat.departmentId = candidate.departmentId;
        seat.rollNumber = candidate.rollNumber;
        
        // Remove from unallocated queue
        context.unallocatedStudents.splice(i, 1);
        return true;
      }
    }
    return false;
  }

  private static isSpatiallyValid(candidate: ExamStudent, targetSeat: SeatNode, grid: SeatNode[][], context: SeatingContext): boolean {
    const x = targetSeat.x;
    const y = targetSeat.y;

    // Get Orthogonal Neighbors (Left, Right, Front, Back)
    const neighbors: SeatNode[] = [];
    if (x > 0) neighbors.push(grid[x-1][y]); // Front
    if (x < grid.length - 1) neighbors.push(grid[x+1][y]); // Back
    if (y > 0) neighbors.push(grid[x][y-1]); // Left
    if (y < grid[0].length - 1) neighbors.push(grid[x][y+1]); // Right

    for (const neighbor of neighbors) {
      if (!neighbor.studentId) continue; // Empty seat

      // Rule: Alternate Departments (No same department physically adjacent)
      if (context.rules.alternateDepartments && neighbor.departmentId === candidate.departmentId) {
        return false;
      }

      // Rule: Prevent consecutive roll numbers
      if (context.rules.preventConsecutiveRollNumbers && neighbor.rollNumber !== null) {
        if (Math.abs(neighbor.rollNumber - candidate.rollNumber) <= 1) {
          return false;
        }
      }
    }

    return true;
  }
}
