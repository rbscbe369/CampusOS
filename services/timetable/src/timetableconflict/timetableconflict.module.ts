import { Module } from '@nestjs/common';
import { TimetableConflictService } from './timetableconflict.service';
import { TimetableConflictController } from './timetableconflict.controller';

@Module({
  controllers: [TimetableConflictController],
  providers: [TimetableConflictService],
  exports: [TimetableConflictService]
})
export class TimetableConflictModule {}
