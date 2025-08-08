import { Controller, Post, Body, Param } from '@nestjs/common';
import { BookingsService } from './bookings.service';

@Controller('bookings')
export class BookingsController {
  constructor(private service: BookingsService) {}
  @Post() create(@Body() body: any) { return this.service.create(body); }
  @Post(':id/release') release(@Param('id') id: number) { return this.service.release(Number(id)); }
}
