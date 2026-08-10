import { Module } from '@nestjs/common';
import { ReportModule } from './report/report.module';
import { AuditModule } from './audit/audit.module';

@Module({
  imports: [ReportModule, AuditModule],
})
export class AppModule {}
