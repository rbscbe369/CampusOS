import { Controller, Post, Param } from '@nestjs/common';
import { IndiaStackService } from './india-stack.service';

@Controller('api/v1/india-stack')
export class IndiaStackController {
  constructor(private readonly service: IndiaStackService) {}

  @Post(':studentId/digilocker/connect')
  async connectDigiLocker(@Param('studentId') id: string) {
    const data = await this.service.connectDigiLocker(id);
    return { success: true, data };
  }

  @Post(':studentId/digilocker/pull-aadhaar')
  async pullAadhaarCard(@Param('studentId') id: string) {
    const data = await this.service.pullAadhaarCard(id);
    return { success: true, data };
  }

  @Post(':studentId/abc/sync')
  async syncAbcCredits(@Param('studentId') id: string) {
    const data = await this.service.syncAbcCredits(id);
    return { success: true, data };
  }
}
