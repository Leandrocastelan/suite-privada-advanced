import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentLedger } from './ledger.entity';
import { PaymentsService } from './payments.service';

@Module({
  imports: [TypeOrmModule.forFeature([PaymentLedger])],
  providers: [PaymentsService],
  exports: [PaymentsService]
})
export class PaymentsModule {}
