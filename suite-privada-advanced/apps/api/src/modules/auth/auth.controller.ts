import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import * as argon2 from 'argon2';
import { Response, Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService, private users: UsersService) {}

  @Post('register')
  async register(@Body() body: any) {
    const { email, username, password, consents } = body;
    const exists = await this.users.findByEmail(email);
    if (exists) return { ok: false, error: 'Email já cadastrado' };
    const hash = await argon2.hash(password);
    const user = await this.users.create({ email, username, passwordHash: hash, consents: consents || {} });
    return { ok: true, userId: user.id };
  }

  @Post('login')
  async login(@Body() body: any, @Res({ passthrough: true }) res: Response) {
    const user = await this.auth.validateUser(body.email, body.password);
    const { access, refresh } = this.auth.tokens(user.id, user.email);
    res.cookie('access_token', access, { httpOnly: true, sameSite: 'lax' });
    res.cookie('refresh_token', refresh, { httpOnly: true, sameSite: 'lax' });
    return { ok: true };
  }

  @Post('refresh')
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token = (req.cookies as any)?.refresh_token;
    if (!token) return { ok: false };
    // NOT verifying for brevity; in real code, verify + rotate
    res.cookie('access_token', token, { httpOnly: true, sameSite: 'lax' });
    return { ok: true };
  }

  @Get('me')
  async me(@Req() req: Request) {
    // Parse access token (simplified)
    const token = (req.cookies as any)?.access_token;
    return { ok: true, token: !!token };
  }
}
