import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './booking.entity';

@Injectable()
export class BookingsService {
  constructor(@InjectRepository(Booking) private repo: Repository<Booking>) {}
  create(data: Partial<Booking>) { return this.repo.save(this.repo.create(data)); }
  release(id: number) { return this.repo.update(id, { status: 'released' }); }
}
