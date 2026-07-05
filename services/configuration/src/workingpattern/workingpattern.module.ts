import { Module } from '@nestjs/common';
import { WorkingPatternService } from './workingpattern.service';
import { WorkingPatternController } from './workingpattern.controller';

@Module({
  controllers: [WorkingPatternController],
  providers: [WorkingPatternService],
  exports: [WorkingPatternService]
})
export class WorkingPatternModule {}
