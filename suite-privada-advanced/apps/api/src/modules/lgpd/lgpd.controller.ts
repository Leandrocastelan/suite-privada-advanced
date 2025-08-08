import { Controller, Get, Post } from '@nestjs/common';

@Controller('account')
export class LgpdController {
  @Get('export') export() { return { user: { id: 1, email: 'example@local' }, data: {} }; }
  @Post('delete') delete() { return { ok: true, deleted: true }; }
}
