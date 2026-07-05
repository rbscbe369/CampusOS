import { SeatingGrid, SeatNode } from './types';

export class HallGenerator {
  /**
   * Translates raw Resource Room data into a 2D Cartesian SeatingGrid.
   * Useful for Graph Coloring adjacency checks.
   */
  public static generateGrid(hallId: string, name: string, totalCapacity: number, cols: number = 5): SeatingGrid {
    const rows = Math.ceil(totalCapacity / cols);
    const seats: SeatNode[][] = [];

    for (let r = 0; r < rows; r++) {
      const rowArr: SeatNode[] = [];
      for (let c = 0; c < cols; c++) {
        // If we exceed capacity in the last row, block the remaining seats
        const isBlocked = (r * cols + c) >= totalCapacity;

        rowArr.push({
          id: `${hallId}-r${r}-c${c}`,
          x: r,
          y: c,
          hallId,
          isBlocked,
          studentId: null,
          departmentId: null,
          rollNumber: null,
        });
      }
      seats.push(rowArr);
    }

    return { hallId, name, rows, columns: cols, seats };
  }

  /**
   * Validates if total hall capacity is mathematically sufficient for the student count.
   */
  public static validateTotalCapacity(halls: SeatingGrid[], studentCount: number): boolean {
    let totalSeats = 0;
    for (const hall of halls) {
      for (const row of hall.seats) {
        for (const seat of row) {
          if (!seat.isBlocked) totalSeats++;
        }
      }
    }
    return totalSeats >= studentCount;
  }
}
