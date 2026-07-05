import { Module } from '@nestjs/common';
import { AcademicYearService } from './academicyear.service';
import { AcademicYearController } from './academicyear.controller';

@Module({
  controllers: [AcademicYearController],
  providers: [AcademicYearService],
  exports: [AcademicYearService]
})
export class AcademicYearModule {}
