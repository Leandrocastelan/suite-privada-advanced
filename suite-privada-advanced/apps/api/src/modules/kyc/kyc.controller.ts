import { Controller, Post, Body, Param } from '@nestjs/common';
import { KycService } from './kyc.service';

@Controller('kyc')
export class KycController {
  constructor(private service: KycService) {}
  @Post('submit') submit(@Body() body: any) { return this.service.submit(body.userId || 1, body.docs); }
  @Post(':userId/review') review(@Param('userId') userId: number, @Body() body: any) {
    return this.service.review(Number(userId), !!body.approve);
  }
}
