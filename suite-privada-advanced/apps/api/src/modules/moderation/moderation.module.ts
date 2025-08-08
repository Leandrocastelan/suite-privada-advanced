import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModerationItem } from './moderation.entity';
import { ModerationService } from './moderation.service';
import { ModerationController } from './moderation.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ModerationItem])],
  providers: [ModerationService],
  controllers: [ModerationController]
})
export class ModerationModule {}
