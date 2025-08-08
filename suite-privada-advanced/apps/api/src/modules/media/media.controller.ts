import { Controller, Post, Body } from '@nestjs/common';
import { MediaService } from './media.service';
import { StorageService } from '../storage/storage.service';
import { v4 as uuidv4 } from 'uuid';

@Controller('media')
export class MediaController {
  constructor(private media: MediaService, private storage: StorageService) {}

  @Post('presign')
  async presign(@Body() body: any) {
    const key = `${uuidv4()}`;
    const url = await this.storage.presignPut(key, body.contentType || 'application/octet-stream');
    const rec = await this.media.requestUpload(body.ownerId || 1, key, body.contentType);
    return { ok: true, key, url, id: rec.id };
  }

  @Post('notify')
  async notify(@Body() body: any) {
    // enqueue for processing (worker will pick it); simplified
    return { ok: true };
  }
}
