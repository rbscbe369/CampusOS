import { Module } from '@nestjs/common';
import { HallAllocationService } from './hallallocation.service';
import { HallAllocationController } from './hallallocation.controller';

@Module({
  controllers: [HallAllocationController],
  providers: [HallAllocationService],
  exports: [HallAllocationService]
})
export class HallAllocationModule {}
