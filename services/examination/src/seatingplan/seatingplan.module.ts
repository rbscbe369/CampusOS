import { Module } from '@nestjs/common';
import { SeatingPlanService } from './seatingplan.service';
import { SeatingPlanController } from './seatingplan.controller';

@Module({
  controllers: [SeatingPlanController],
  providers: [SeatingPlanService],
  exports: [SeatingPlanService]
})
export class SeatingPlanModule {}
