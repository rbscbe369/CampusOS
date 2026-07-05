export interface SyntheticInstitution {
  id: string;
  studentCount: number;
  facultyCount: number;
  roomCount: number;
  data: any; // Simplified payload container for tests
}

export class DatasetGenerator {
  public static generate(size: 'SMALL' | 'MEDIUM' | 'LARGE'): SyntheticInstitution {
    switch(size) {
      case 'SMALL':
        return this.build(500, 30, 25);
      case 'MEDIUM':
        return this.build(5000, 250, 120);
      case 'LARGE':
        return this.build(20000, 1000, 500);
    }
  }

  private static build(students: number, faculty: number, rooms: number): SyntheticInstitution {
    console.log(`[DatasetGenerator] Building Synthetic Institution: ${students} Students | ${faculty} Faculty | ${rooms} Rooms`);
    
    // In a real execution, this would construct the massive nested TS Maps needed by the engines.
    return {
      id: `synthetic-${students}`,
      studentCount: students,
      facultyCount: faculty,
      roomCount: rooms,
      data: {
        // Mock payload structure
        faculty: Array.from({length: faculty}, (_, i) => ({ id: `f-${i}`, name: `Faculty ${i}` }))
      }
    };
  }
}
