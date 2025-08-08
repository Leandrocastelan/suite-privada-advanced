import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';

@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService) {}

  async validateUser(email: string, pass: string) {
    const user = await this.users.findByEmail(email);
    if (!user) throw new UnauthorizedException();
    const ok = await argon2.verify(user.passwordHash, pass);
    if (!ok) throw new UnauthorizedException();
    return user;
  }

  tokens(userId: number, email: string) {
    const access = this.jwt.sign({ sub: userId, email }, { secret: process.env.API_JWT_ACCESS_SECRET, expiresIn: '15m' });
    const refresh = this.jwt.sign({ sub: userId, email }, { secret: process.env.API_JWT_REFRESH_SECRET, expiresIn: '14d' });
    return { access, refresh };
  }
}
