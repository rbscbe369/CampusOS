import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateOrganizationUnitDto {
  @ApiProperty({ description: 'Name of the organization unit' })
  @IsString()
  name!: string;

  @ApiProperty({ description: 'Short code for the organization (e.g. DGT)' })
  @IsString()
  code!: string;

  @ApiProperty({ description: 'ID of the organization level type (e.g. TRUST, CAMPUS)' })
  @IsString()
  levelId!: string;

  @ApiPropertyOptional({ description: 'Parent organization ID for hierarchical tree' })
  @IsString()
  @IsOptional()
  parentId?: string;

  @ApiPropertyOptional({ description: 'Status of the organization' })
  @IsString()
  @IsOptional()
  status?: string;
}
