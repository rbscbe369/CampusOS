import { Module } from '@nestjs/common';
import { TimetableModule } from './timetable/timetable.module';
import { TimetableVersionModule } from './timetableversion/timetableversion.module';
import { TimetableSlotModule } from './timetableslot/timetableslot.module';
import { TimetableConflictModule } from './timetableconflict/timetableconflict.module';

@Module({
  imports: [TimetableModule, TimetableVersionModule, TimetableSlotModule, TimetableConflictModule],
})
export class AppModule {}
