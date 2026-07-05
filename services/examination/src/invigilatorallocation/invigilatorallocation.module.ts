import { Module } from '@nestjs/common';
import { InvigilatorAllocationService } from './invigilatorallocation.service';
import { InvigilatorAllocationController } from './invigilatorallocation.controller';

@Module({
  controllers: [InvigilatorAllocationController],
  providers: [InvigilatorAllocationService],
  exports: [InvigilatorAllocationService]
})
export class InvigilatorAllocationModule {}
