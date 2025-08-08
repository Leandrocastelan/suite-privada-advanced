import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './profile.entity';

@Injectable()
export class ProfilesService {
  constructor(@InjectRepository(Profile) private repo: Repository<Profile>) {}

  async getOrCreate(userId: number) {
    let p = await this.repo.findOne({ where: { userId } });
    if (!p) { p = await this.repo.save(this.repo.create({ userId })); }
    return p;
  }

  async update(userId: number, data: Partial<Profile>) {
    const p = await this.getOrCreate(userId);
    Object.assign(p, data);
    return this.repo.save(p);
  }
}
