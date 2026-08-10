import { Module } from '@nestjs/common';
import { OrganizationUnitController } from './organization-unit.controller';
import { OrganizationUnitService } from './organization-unit.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [OrganizationUnitController],
  providers: [OrganizationUnitService]
})
export class OrganizationUnitModule {}
