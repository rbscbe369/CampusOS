import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class IndiaStackService {
  private prisma = new PrismaClient();

  // -------------------------
  // DIGILOCKER OAUTH FLOW (MOCKED)
  // -------------------------
  async connectDigiLocker(studentId: string) {
    const student = await this.prisma.student.findUnique({ where: { id: studentId }});
    if (!student) throw new NotFoundException('Student not found');

    // MOCK: In production, this would redirect to DigiLocker OAuth and return a callback with tokens.
    const connection = await this.prisma.digiLockerConnection.upsert({
      where: { studentId },
      update: { syncStatus: 'CONNECTED', lastSyncedAt: new Date(), digilockerId: `DL-${studentId.substring(0,6)}` },
      create: {
        studentId,
        digilockerId: `DL-${studentId.substring(0,6)}`,
        syncStatus: 'CONNECTED',
        lastSyncedAt: new Date(),
        accessToken: 'mock_dl_access_token_xyz',
      }
    });

    return { success: true, message: 'Successfully authenticated with DigiLocker.', connection };
  }

  // -------------------------
  // FETCH VERIFIED DOCUMENTS
  // -------------------------
  async pullAadhaarCard(studentId: string) {
    const conn = await this.prisma.digiLockerConnection.findUnique({ where: { studentId } });
    if (!conn || conn.syncStatus !== 'CONNECTED') throw new Error('DigiLocker not connected');

    // MOCK: Fetch cryptographically signed Aadhaar XML from UIDAI via DigiLocker API
    const doc = await this.prisma.governmentDocument.create({
      data: {
        studentId,
        documentType: 'AADHAAR',
        documentNumber: `XXXX-XXXX-${Math.floor(1000 + Math.random() * 9000)}`,
        issuer: 'UIDAI',
        issueDate: new Date('2020-01-01'),
        isVerified: true,
        fileUrl: 'https://digilocker.gov.in/mock-aadhaar.pdf'
      }
    });

    return { success: true, message: 'Verified Aadhaar Card pulled successfully.', document: doc };
  }

  // -------------------------
  // ACADEMIC BANK OF CREDITS (ABC)
  // -------------------------
  async syncAbcCredits(studentId: string) {
    const student = await this.prisma.student.findUnique({ where: { id: studentId }});
    if (!student) throw new NotFoundException('Student not found');

    // MOCK: Call ABC Registry API to fetch total credits for the student's ABC ID
    const simulatedCredits = Math.floor(100 + Math.random() * 60);

    const abc = await this.prisma.academicBankOfCredits.upsert({
      where: { studentId },
      update: { totalCredits: simulatedCredits, lastSyncedAt: new Date() },
      create: {
        studentId,
        abcId: `ABC-${Math.floor(100000000000 + Math.random() * 900000000000)}`,
        totalCredits: simulatedCredits,
        lastSyncedAt: new Date()
      }
    });

    return { success: true, message: `Synced ${simulatedCredits} credits from Academic Bank of Credits.`, data: abc };
  }
}
