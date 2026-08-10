import { Module } from '@nestjs/common';
import { ExaminationModule } from './examination/examination.module';
import { ExaminationSessionModule } from './examinationsession/examinationsession.module';
import { HallAllocationModule } from './hallallocation/hallallocation.module';
import { SeatingPlanModule } from './seatingplan/seatingplan.module';
import { InvigilatorAllocationModule } from './invigilatorallocation/invigilatorallocation.module';
import { HallTicketModule } from './hallticket/hallticket.module';

@Module({
  imports: [
    ExaminationModule,
    ExaminationSessionModule,
    HallAllocationModule,
    SeatingPlanModule,
    InvigilatorAllocationModule,
    HallTicketModule
  ],
})
export class AppModule {}
