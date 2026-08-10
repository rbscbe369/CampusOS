import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class CampusService {
  private prisma = new PrismaClient();

  // -------------------------
  // TRANSPORT MANAGEMENT
  // -------------------------
  async getVehicles() {
    return this.prisma.transportVehicle.findMany({
      include: { routes: true }
    });
  }

  async getRoutes(institutionId: string) {
    return this.prisma.transportRoute.findMany({
      where: { institutionId },
      include: { vehicle: true }
    });
  }

  // -------------------------
  // VISITOR / GATE PASS
  // -------------------------
  async getGatePasses() {
    return this.prisma.digitalGatePass.findMany({
      orderBy: { validFrom: 'desc' }
    });
  }

  async issueGatePass(data: any) {
    return this.prisma.digitalGatePass.create({
      data: {
        entityId: data.entityId || 'VISITOR-NEW',
        entityType: data.entityType || 'VISITOR',
        purpose: data.purpose,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 4 * 60 * 60 * 1000), // Valid for 4 hours
        status: 'ISSUED'
      }
    });
  }

  // -------------------------
  // MEDICAL CENTER
  // -------------------------
  async getMedicalRecords(institutionId: string) {
    // Note: In production, this would be scoped to ROLE_NURSE / ROLE_DOCTOR
    return this.prisma.medicalRecord.findMany({
      where: { institutionId },
      orderBy: { incidentDate: 'desc' }
    });
  }

  async addMedicalRecord(data: any) {
    return this.prisma.medicalRecord.create({
      data: {
        institutionId: data.institutionId,
        entityId: data.entityId,
        entityType: data.entityType || 'STUDENT',
        diagnosis: data.diagnosis,
        prescription: data.prescription,
        isEmergency: data.isEmergency || false,
        doctorName: data.doctorName || 'Campus Nurse'
      }
    });
  }
}
