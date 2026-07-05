import { Module } from '@nestjs/common';
import { TimetableSlotService } from './timetableslot.service';
import { TimetableSlotController } from './timetableslot.controller';

@Module({
  controllers: [TimetableSlotController],
  providers: [TimetableSlotService],
  exports: [TimetableSlotService]
})
export class TimetableSlotModule {}
