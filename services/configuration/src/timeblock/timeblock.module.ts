import { Module } from '@nestjs/common';
import { TimeBlockService } from './timeblock.service';
import { TimeBlockController } from './timeblock.controller';

@Module({
  controllers: [TimeBlockController],
  providers: [TimeBlockService],
  exports: [TimeBlockService]
})
export class TimeBlockModule {}
