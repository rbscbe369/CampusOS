import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { TelemetryService } from './telemetry.service';

@Controller('api/v1/iot')
export class TelemetryController {
  constructor(private readonly service: TelemetryService) {}

  @Get('state')
  async getCampusState() {
    const data = await this.service.getCampusState();
    return { success: true, data };
  }

  @Post('register')
  async registerDevice(@Body() dto: { buildingId: string, deviceType: string, macAddress: string, ipAddress: string }) {
    const data = await this.service.registerDevice(dto);
    return { success: true, data };
  }

  @Post('ingest/:mac')
  async ingestPayload(@Param('mac') mac: string, @Body() payload: any) {
    const data = await this.service.ingestPayload(mac, payload);
    return { success: true, data };
  }

  @Post('actuate/:mac')
  async sendCommand(@Param('mac') mac: string, @Body() body: { command: string }) {
    const data = await this.service.sendCommand(mac, body.command);
    return { success: true, data };
  }
}
