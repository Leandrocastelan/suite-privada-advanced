import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentLedger } from './ledger.entity';

@Injectable()
export class PaymentsService {
  constructor(@InjectRepository(PaymentLedger) private repo: Repository<PaymentLedger>) {}
  hold(bookingId: number, amountCents: number) { return this.repo.save(this.repo.create({ bookingId, amountCents, status: 'held' })); }
  release(bookingId: number) { return this.repo.update({ bookingId }, { status: 'released' }); }
}
