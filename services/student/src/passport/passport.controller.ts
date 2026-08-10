import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PassportService } from './passport.service';
import { CreatePassportDto } from './dto/create-passport.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Global Student Passport')
@Controller('passports')
export class PassportController {
  constructor(private readonly passportService: PassportService) {}

  @Post()
  @ApiOperation({ summary: 'Mint a new Global Student Passport' })
  @ApiResponse({ status: 201, description: 'The passport has been successfully minted.' })
  create(@Body() createDto: CreatePassportDto): Promise<any> {
    return this.passportService.mintPassport(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all active Student Passports' })
  @ApiResponse({ status: 200, description: 'Returns all student passports.' })
  findAll(): Promise<any> {
    return this.passportService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific Passport by ID' })
  @ApiResponse({ status: 200, description: 'Returns the requested passport with deeply populated ledger records.' })
  @ApiResponse({ status: 404, description: 'Passport not found.' })
  findOne(@Param('id') id: string): Promise<any> {
    return this.passportService.findOne(id);
  }

  @Post(':id/certificates')
  @ApiOperation({ summary: 'Mint a new verified digital certificate to the passport' })
  addCertificate(@Param('id') id: string, @Body() data: any): Promise<any> {
    return this.passportService.addCertificate(id, data);
  }

  @Post(':id/academic-records')
  @ApiOperation({ summary: 'Write an immutable historical academic record to the ledger' })
  addRecord(@Param('id') id: string, @Body() data: any): Promise<any> {
    return this.passportService.addHistoricalRecord(id, data);
  }
}
