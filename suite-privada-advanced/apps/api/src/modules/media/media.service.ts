import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MediaAsset } from './media.entity';

@Injectable()
export class MediaService {
  constructor(@InjectRepository(MediaAsset) private repo: Repository<MediaAsset>) {}
  async requestUpload(ownerId: number, key: string, contentType: string) {
    const m = await this.repo.save(this.repo.create({ ownerId, key, status: 'pending' }));
    return m;
  }
}
