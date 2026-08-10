import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  async register(dto: RegisterDto): Promise<any> {
    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ email: dto.email }, { username: dto.username }] }
    });

    if (existing) {
      throw new ConflictException('User with this email or username already exists.');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(dto.password, salt);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        username: dto.username,
        passwordHash,
        status: 'ACTIVE',
      },
    });

    // Exclude passwordHash from response
    const { passwordHash: _, ...result } = user;
    return result;
  }

  async login(dto: LoginDto): Promise<any> {
    const email = dto.email.trim();
    console.log(`[AuthService] Attempting login for email: "${email}" with password length: ${dto.password.length}`);
    const user = await this.prisma.user.findUnique({
      where: { email }
    });

    if (!user || user.status !== 'ACTIVE') {
      console.log(`[AuthService] User not found or inactive for email: ${dto.email}`);
      throw new UnauthorizedException('Invalid credentials or inactive account.');
    }

    const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isMatch) {
      console.log(`[AuthService] Invalid password provided for email: ${dto.email}`);
      throw new UnauthorizedException('Invalid credentials.');
    }

    // Update last login
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() }
    });

    const payload = { sub: user.id, username: user.username, email: user.email };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        username: user.username
      }
    };
  }
}
