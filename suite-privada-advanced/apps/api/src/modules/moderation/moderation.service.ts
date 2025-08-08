import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ModerationItem } from './moderation.entity';

@Injectable()
export class ModerationService {
  constructor(@InjectRepository(ModerationItem) private repo: Repository<ModerationItem>) {}
  queue(refId: number, refType: string) { return this.repo.save(this.repo.create({ refId, refType })); }
  decide(id: number, status: 'approved' | 'rejected') { return this.repo.update(id, { status }); }
}
