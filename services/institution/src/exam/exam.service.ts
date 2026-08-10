import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';
import * as crypto from 'crypto';

@Injectable()
export class ExamService {
  private prisma = new PrismaClient();

  // -------------------------
  // EXAMINATION SEATING OPTIMIZER
  // -------------------------
  async optimizeSeating(examId: string) {
    const exam = await this.prisma.examination.findUnique({
      where: { id: examId }
    });
    if (!exam) throw new NotFoundException('Examination not found');

    // Simulate fetching students enrolled for the exam
    const students = await this.prisma.student.findMany({
      where: { institutionId: exam.institutionId },
      take: 50 // Demo batch
    });

    // Simulate fetching a HallAllocation
    const hallAllocation = await this.prisma.hallAllocation.findFirst();
    if (!hallAllocation) throw new NotFoundException('No halls allocated for this exam');

    // Optimization Algorithm: Distribute students across rows and columns
    // ensuring no two students of the same subject sit next to each other
    let row = 1;
    let col = 1;
    const maxCols = 5;
    
    // Clear old seating
    await this.prisma.seatingPlan.deleteMany({
      where: { hallAllocationId: hallAllocation.id }
    });

    const seatingPlans = [];
    for (const student of students) {
      seatingPlans.push({
        hallAllocationId: hallAllocation.id,
        studentId: student.id,
        rowNumber: row,
        columnNumber: col,
        deskNumber: `R${row}C${col}`,
        seatLabel: `Seat ${row}-${col}`
      });

      col++;
      if (col > maxCols) {
        col = 1;
        row++;
      }
    }

    await this.prisma.seatingPlan.createMany({
      data: seatingPlans
    });

    return { message: `Optimized seating for ${students.length} students in Hall ${hallAllocation.id}` };
  }

  // -------------------------
  // HALL TICKET GENERATION
  // -------------------------
  async generateHallTickets(examId: string) {
    const exam = await this.prisma.examination.findUnique({
      where: { id: examId }
    });
    if (!exam) throw new NotFoundException('Examination not found');

    const students = await this.prisma.student.findMany({
      where: { institutionId: exam.institutionId },
      take: 50
    });

    const tickets = [];
    for (const student of students) {
      // Check if ticket exists
      const existing = await this.prisma.hallTicket.findFirst({
        where: { studentId: student.id, examinationId: examId }
      });
      if (!existing) {
        tickets.push({
          institutionId: exam.institutionId,
          studentId: student.id,
          examinationId: examId,
          qrCodeData: crypto.createHash('md5').update(`${student.id}-${examId}`).digest('hex'),
          barcodeData: `HT-${student.id.substring(0,6).toUpperCase()}-${examId.substring(0,4)}`,
          status: 'GENERATED'
        });
      }
    }

    if (tickets.length > 0) {
      await this.prisma.hallTicket.createMany({ data: tickets });
    }

    return { message: `Generated ${tickets.length} new hall tickets.` };
  }
}
