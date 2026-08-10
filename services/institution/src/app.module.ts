import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { OrganizationUnitModule } from './organization-unit/organization-unit.module';
import { AdmissionsModule } from './admissions/admissions.module';
import { ExamModule } from './exam/exam.module';

@Module({
  imports: [PrismaModule, OrganizationUnitModule, AdmissionsModule, ExamModule],
})
export class AppModule {}
