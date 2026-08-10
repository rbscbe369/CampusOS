import { Module } from '@nestjs/common';
import { CalendarEventModule } from './calendarevent/calendarevent.module';

@Module({
  imports: [CalendarEventModule],
})
export class AppModule {}
