import { Module } from '@nestjs/common';\nimport { CalendarEventModule } from './calendarevent/calendarevent.module';

@Module({
  imports: [CalendarEventModule],
})
export class AppModule {}
