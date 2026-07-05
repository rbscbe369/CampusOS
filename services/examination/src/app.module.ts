import { Module } from '@nestjs/common';\nimport { ExaminationModule } from './examination/examination.module';\nimport { ExaminationSessionModule } from './examinationsession/examinationsession.module';\nimport { HallAllocationModule } from './hallallocation/hallallocation.module';\nimport { SeatingPlanModule } from './seatingplan/seatingplan.module';\nimport { InvigilatorAllocationModule } from './invigilatorallocation/invigilatorallocation.module';\nimport { HallTicketModule } from './hallticket/hallticket.module';

@Module({
  imports: [ExaminationModule, ExaminationSessionModule, HallAllocationModule, SeatingPlanModule, InvigilatorAllocationModule, HallTicketModule],
})
export class AppModule {}
