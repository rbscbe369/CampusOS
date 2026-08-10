import { Module } from '@nestjs/common';
import { IndiaStackController } from './india-stack.controller';
import { IndiaStackService } from './india-stack.service';

@Module({
  controllers: [IndiaStackController],
  providers: [IndiaStackService],
})
export class IndiaStackModule {}
