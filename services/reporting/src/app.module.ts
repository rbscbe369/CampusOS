import { Module } from '@nestjs/common';\nimport { ReportModule } from './report/report.module';\nimport { AuditModule } from './audit/audit.module';

@Module({
  imports: [ReportModule, AuditModule],
})
export class AppModule {}
