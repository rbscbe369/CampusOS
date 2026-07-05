import { Module } from '@nestjs/common';
import { ExaminationSessionService } from './examinationsession.service';
import { ExaminationSessionController } from './examinationsession.controller';

@Module({
  controllers: [ExaminationSessionController],
  providers: [ExaminationSessionService],
  exports: [ExaminationSessionService]
})
export class ExaminationSessionModule {}
