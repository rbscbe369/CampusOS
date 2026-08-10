import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class TelemetryService {
  private prisma = new PrismaClient();

  // -------------------------
  // PROVISION IOT HARDWARE
  // -------------------------
  async registerDevice(data: { buildingId: string, deviceType: string, macAddress: string, ipAddress: string }) {
    const building = await this.prisma.building.findUnique({ where: { id: data.buildingId }});
    if (!building) throw new NotFoundException('Building not found');

    const device = await this.prisma.ioTDevice.create({
      data: {
        buildingId: building.id,
        deviceType: data.deviceType,
        macAddress: data.macAddress,
        ipAddress: data.ipAddress,
        status: 'ONLINE',
        lastHeartbeat: new Date()
      }
    });

    return { message: 'Hardware registered to Digital Twin.', device };
  }

  // -------------------------
  // INGEST TELEMETRY
  // -------------------------
  async ingestPayload(macAddress: string, payload: any) {
    const device = await this.prisma.ioTDevice.findUnique({ where: { macAddress } });
    if (!device) throw new NotFoundException('Unregistered MAC Address');

    // Update Heartbeat
    await this.prisma.ioTDevice.update({
      where: { id: device.id },
      data: { status: 'ONLINE', lastHeartbeat: new Date() }
    });

    // Log the payload to the time-series ledger
    const log = await this.prisma.ioTTelemetryLog.create({
      data: {
        deviceId: device.id,
        payload: payload,
      }
    });

    return { success: true, logId: log.id };
  }

  // -------------------------
  // ACTUATION & COMMANDS
  // -------------------------
  async sendCommand(macAddress: string, command: string) {
    const device = await this.prisma.ioTDevice.findUnique({ where: { macAddress } });
    if (!device) throw new NotFoundException('Unregistered MAC Address');

    // MOCK: In production, this would send an MQTT publish or HTTP POST to the physical IP address.
    // We log the actuation command back into the telemetry stream for the audit trail.
    await this.prisma.ioTTelemetryLog.create({
      data: {
        deviceId: device.id,
        payload: { command: command, status: 'EXECUTED_BY_ADMIN' },
      }
    });

    return { success: true, message: `Command '${command}' transmitted to device ${macAddress}.` };
  }

  // -------------------------
  // DIGITAL TWIN DASHBOARD API
  // -------------------------
  async getCampusState() {
    return this.prisma.building.findMany({
      include: {
        devices: {
          include: {
            telemetryLogs: {
              orderBy: { recordedAt: 'desc' },
              take: 1
            }
          }
        }
      },
      take: 5 // Get 5 buildings for the UI
    });
  }
}
