import { Module } from '@nestjs/common';
import { ConfigurationItemModule } from './configurationitem/configurationitem.module';
import { WorkingPatternModule } from './workingpattern/workingpattern.module';
import { ShiftModule } from './shift/shift.module';
import { TimeBlockModule } from './timeblock/timeblock.module';
import { RuleModule } from './rule/rule.module';

@Module({
  imports: [ConfigurationItemModule, WorkingPatternModule, ShiftModule, TimeBlockModule, RuleModule],
})
export class AppModule {}
