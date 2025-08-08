import { Controller, Get, Post, Body } from '@nestjs/common';
import { ProfilesService } from './profiles.service';

@Controller('profiles')
export class ProfilesController {
  constructor(private service: ProfilesService) {}
  @Get('me') async me() { return { ok: true }; }
  @Post('me') async update(@Body() body: any) { return this.service.update(body.userId || 1, body); }
}
