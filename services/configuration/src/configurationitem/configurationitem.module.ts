import { Module } from '@nestjs/common';
import { ConfigurationItemService } from './configurationitem.service';
import { ConfigurationItemController } from './configurationitem.controller';

@Module({
  controllers: [ConfigurationItemController],
  providers: [ConfigurationItemService],
  exports: [ConfigurationItemService]
})
export class ConfigurationItemModule {}
