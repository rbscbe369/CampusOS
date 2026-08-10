import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { PassportModule } from './passport/passport.module';
import { IndiaStackModule } from './india-stack/india-stack.module';

@Module({
  imports: [PrismaModule, PassportModule, IndiaStackModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
