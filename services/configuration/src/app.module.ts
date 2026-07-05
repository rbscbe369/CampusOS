import { Module } from '@nestjs/common';\nimport { ConfigurationItemModule } from './configurationitem/configurationitem.module';\nimport { WorkingPatternModule } from './workingpattern/workingpattern.module';\nimport { ShiftModule } from './shift/shift.module';\nimport { TimeBlockModule } from './timeblock/timeblock.module';\nimport { RuleModule } from './rule/rule.module';

@Module({
  imports: [ConfigurationItemModule, WorkingPatternModule, ShiftModule, TimeBlockModule, RuleModule],
})
export class AppModule {}
