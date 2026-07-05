import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { LoginDTO } from '@campusos/types';

@Injectable()
export class AuthService {
  private prisma = new PrismaClient();

  constructor(private jwtService: JwtService) {}

  async login(loginDto: LoginDTO) {
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email: loginDto.emailOrUsername },
          { username: loginDto.emailOrUsername }
        ]
      },
      include: {
        roles: {
          include: {
            role: {
              include: {
                permissions: {
                  include: { permission: true }
                }
              }
            }
          }
        }
      }
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.status === 'LOCKED') {
      if (user.accountLockUntil && user.accountLockUntil > new Date()) {
        throw new UnauthorizedException('Account is locked. Try again later.');
      } else {
        await this.prisma.user.update({
          where: { id: user.id },
          data: { status: 'ACTIVE', failedLoginCount: 0, accountLockUntil: null }
        });
      }
    } else if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account is not active');
    }

    const isMatch = await bcrypt.compare(loginDto.password, user.passwordHash);
    
    if (!isMatch) {
      const failedCount = user.failedLoginCount + 1;
      if (failedCount >= 5) {
        await this.prisma.user.update({
          where: { id: user.id },
          data: { 
            failedLoginCount: failedCount, 
            status: 'LOCKED',
            accountLockUntil: new Date(Date.now() + 15 * 60 * 1000) // 15 mins lock
          }
        });
      } else {
        await this.prisma.user.update({
          where: { id: user.id },
          data: { failedLoginCount: failedCount }
        });
      }
      throw new UnauthorizedException('Invalid credentials');
    }

    // Reset failed counts on success
    await this.prisma.user.update({
      where: { id: user.id },
      data: { failedLoginCount: 0, accountLockUntil: null, lastLogin: new Date() }
    });

    // Extract permissions and roles
    const roles = user.roles.map(r => ({ id: r.role.id, name: r.role.name }));
    const permissions = new Set<string>();
    user.roles.forEach(ur => {
      ur.role.permissions.forEach(rp => permissions.add(rp.permission.name));
    });

    const payload = { 
      sub: user.id, 
      institutionId: user.institutionId,
      username: user.username,
      email: user.email,
      roles,
      permissions: Array.from(permissions)
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        institutionId: user.institutionId,
        username: user.username,
        email: user.email,
        roles,
        permissions: Array.from(permissions),
        status: user.status
      }
    };
  }

  async logout(userId: string) {
    return { success: true, message: 'Logged out successfully' };
  }
}
