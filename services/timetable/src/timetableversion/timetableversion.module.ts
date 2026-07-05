import { Module } from '@nestjs/common';
import { TimetableVersionService } from './timetableversion.service';
import { TimetableVersionController } from './timetableversion.controller';

@Module({
  controllers: [TimetableVersionController],
  providers: [TimetableVersionService],
  exports: [TimetableVersionService]
})
export class TimetableVersionModule {}
