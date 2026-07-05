import { Module } from '@nestjs/common';\nimport { TimetableModule } from './timetable/timetable.module';\nimport { TimetableVersionModule } from './timetableversion/timetableversion.module';\nimport { TimetableSlotModule } from './timetableslot/timetableslot.module';\nimport { TimetableConflictModule } from './timetableconflict/timetableconflict.module';

@Module({
  imports: [TimetableModule, TimetableVersionModule, TimetableSlotModule, TimetableConflictModule],
})
export class AppModule {}
