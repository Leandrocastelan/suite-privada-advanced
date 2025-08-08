import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class PaymentLedger {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  bookingId: number;

  @Column({ default: 'held' })
  status: 'held' | 'released' | 'refunded';

  @Column({ type: 'int' })
  amountCents: number;

  @CreateDateColumn()
  createdAt: Date;
}
