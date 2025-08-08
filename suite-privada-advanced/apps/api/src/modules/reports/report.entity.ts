import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Report {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  targetId: number;

  @Column()
  targetType: string;

  @Column({ type: 'text' })
  reason: string;

  @Column({ default: 'open' })
  status: 'open' | 'closed';

  @CreateDateColumn()
  createdAt: Date;
}
