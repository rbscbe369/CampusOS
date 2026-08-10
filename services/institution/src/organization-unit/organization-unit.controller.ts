import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { OrganizationUnitService } from './organization-unit.service';
import { CreateOrganizationUnitDto } from './dto/create-organization-unit.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Enterprise Organization Control Center')
@Controller('organizations')
export class OrganizationUnitController {
  constructor(private readonly orgUnitService: OrganizationUnitService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new Organization Unit (Trust, University, or Campus)' })
  @ApiResponse({ status: 201, description: 'The organization has been successfully created.' })
  create(@Body() createDto: CreateOrganizationUnitDto) {
    return this.orgUnitService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get the complete Organization Lineage tree' })
  @ApiResponse({ status: 200, description: 'Returns all organizations with their immediate children.' })
  findAll() {
    return this.orgUnitService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific Organization by ID' })
  @ApiResponse({ status: 200, description: 'Returns the requested organization.' })
  @ApiResponse({ status: 404, description: 'Organization not found.' })
  findOne(@Param('id') id: string) {
    return this.orgUnitService.findOne(id);
  }
}
