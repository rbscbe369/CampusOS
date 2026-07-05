import { Module } from '@nestjs/common';
import { HallTicketService } from './hallticket.service';
import { HallTicketController } from './hallticket.controller';

@Module({
  controllers: [HallTicketController],
  providers: [HallTicketService],
  exports: [HallTicketService]
})
export class HallTicketModule {}
