import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';

@Entity()
export class Profile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column({ default: '' })
  bio: string;

  @Column({ default: '' })
  displayName: string;

  @Column({ nullable: true })
  avatarKey: string;

  @Column({ type: 'jsonb', default: {} })
  geoprivacy: any;

  @Column({ type: 'float', default: 0 })
  ratingConf: number;

  @Column({ type: 'float', default: 0 })
  ratingProf: number;
}
