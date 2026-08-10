import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsDateString, IsOptional, IsObject } from 'class-validator';

export class CreatePassportDto {
  @ApiProperty({ description: 'First name of the student' })
  @IsString()
  firstName!: string;

  @ApiProperty({ description: 'Last name of the student' })
  @IsString()
  lastName!: string;

  @ApiProperty({ description: 'Date of birth (ISO Date)' })
  @IsDateString()
  dateOfBirth!: string;

  @ApiPropertyOptional({ description: 'Unchangeable demographics object' })
  @IsObject()
  @IsOptional()
  identityJson?: Record<string, any>;
}
