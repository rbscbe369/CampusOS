import { Controller, Post, Body, Get, UseGuards, Delete, Param } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDTO } from '@campusos/types';
import { PublicRoute } from '../common/decorators/public-route.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('api/v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @PublicRoute()
  @Post('login')
  async login(@Body() loginDto: LoginDTO) {
    const result = await this.authService.login(loginDto);
    return {
      success: true,
      message: 'Login successful',
      data: result,
      meta: {}
    };
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  async logout(@CurrentUser() user: any) {
    const result = await this.authService.logout(user.sub);
    return {
      success: true,
      message: 'Logout successful',
      data: result,
      meta: {}
    };
  }
  
  @UseGuards(JwtAuthGuard)
  @Get('me')
  async me(@CurrentUser() user: any) {
    return {
      success: true,
      message: 'User retrieved',
      data: user,
      meta: {}
    };
  }
}
