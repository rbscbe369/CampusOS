import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { AdmissionsService } from './admissions.service';
import { CreateAdmissionDto } from './dto/create-admission.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Admissions & Enrollment')
@Controller('admissions')
export class AdmissionsController {
  constructor(private readonly admissionsService: AdmissionsService) {}

  @Post()
  @ApiOperation({ summary: 'Enroll a new student into an institution' })
  create(@Body() createDto: CreateAdmissionDto): Promise<any> {
    return this.admissionsService.create(createDto);
  }

  @Get('institution/:institutionId')
  @ApiOperation({ summary: 'Get all enrolled students for an institution' })
  findAll(@Param('institutionId') institutionId: string): Promise<any> {
    return this.admissionsService.findAll(institutionId);
  }

  @Post('leads')
  @ApiOperation({ summary: 'Capture a new admission lead/inquiry' })
  createLead(@Body() dto: any): Promise<any> {
    return this.admissionsService.createLead(dto);
  }

  @Get('leads/institution/:institutionId')
  @ApiOperation({ summary: 'Get all admission leads for an institution' })
  getLeads(@Param('institutionId') institutionId: string): Promise<any> {
    return this.admissionsService.getLeads(institutionId);
  }

  @Post('leads/:id/status') // Using POST instead of PATCH for simplicity in standard fetch
  @ApiOperation({ summary: 'Update the status of an admission lead' })
  updateLeadStatus(@Param('id') id: string, @Body() body: { status: string }): Promise<any> {
    return this.admissionsService.updateLeadStatus(id, body.status);
  }
}
