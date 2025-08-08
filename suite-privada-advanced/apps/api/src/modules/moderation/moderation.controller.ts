import { Controller, Post, Body, Param } from '@nestjs/common';
import { ModerationService } from './moderation.service';

@Controller('moderation')
export class ModerationController {
  constructor(private service: ModerationService) {}
  @Post('queue') queue(@Body() body: any) { return this.service.queue(body.refId, body.refType); }
  @Post(':id/:status') decide(@Param('id') id: number, @Param('status') status: 'approved'|'rejected') {
    return this.service.decide(Number(id), status);
  }
}
