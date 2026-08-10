import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CopilotModule } from './copilot/copilot.module';

@Module({
  imports: [CopilotModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
