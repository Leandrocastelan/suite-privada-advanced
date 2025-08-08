import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class MediaAsset {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  ownerId: number;

  @Column()
  key: string;

  @Column({ default: 'pending' })
  status: 'pending' | 'ready' | 'blocked';

  @Column({ nullable: true })
  thumbKey: string;

  @Column({ nullable: true })
  fingerprint: string;

  @CreateDateColumn()
  createdAt: Date;
}
