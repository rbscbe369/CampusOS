import { Module } from '@nestjs/common';
import { CalendarEventService } from './calendarevent.service';
import { CalendarEventController } from './calendarevent.controller';

@Module({
  controllers: [CalendarEventController],
  providers: [CalendarEventService],
  exports: [CalendarEventService]
})
export class CalendarEventModule {}
