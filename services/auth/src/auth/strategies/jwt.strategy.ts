import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'fallback_secret',
    });
  }

  async validate(payload: any) {
    return { 
      sub: payload.sub, 
      institutionId: payload.institutionId, 
      username: payload.username, 
      email: payload.email, 
      roles: payload.roles, 
      permissions: payload.permissions,
      status: 'ACTIVE' // we assume active if token is valid, further checked by guard
    };
  }
}
