import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ description: 'Unique username' })
  @IsString()
  username!: string;

  @ApiProperty({ description: 'Valid email address' })
  @IsEmail()
  email!: string;

  @ApiProperty({ description: 'Secure password' })
  @IsString()
  @MinLength(6)
  password!: string;
}

export class LoginDto {
  @ApiProperty({ description: 'Registered email address' })
  @IsEmail()
  email!: string;

  @ApiProperty({ description: 'Account password' })
  @IsString()
  password!: string;
}
