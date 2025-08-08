import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProfilesModule } from './profiles/profiles.module';
import { MediaModule } from './media/media.module';
import { StorageModule } from './storage/storage.module';
import { ChatModule } from './chat/chat.module';
import { BookingsModule } from './bookings/bookings.module';
import { PaymentsModule } from './payments/payments.module';
import { ModerationModule } from './moderation/moderation.module';
import { ReportsModule } from './reports/reports.module';
import { NotificationsModule } from './notifications/notifications.module';
import { KycModule } from './kyc/kyc.module';
import { AdminModule } from './admin/admin.module';
import { LgpdModule } from './lgpd/lgpd.module';
import config from '../shared/config';
import { entities } from '../shared/entities';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [config] }),
    ThrottlerModule.forRoot([{ ttl: 60, limit: 120 }]),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: process.env.POSTGRES_HOST,
        port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
        username: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DB,
        entities,
        synchronize: false,
        migrations: ['dist/src/migrations/*.js'],
        migrationsRun: false
      }),
    }),
    AuthModule,
    UsersModule,
    ProfilesModule,
    MediaModule,
    StorageModule,
    ChatModule,
    BookingsModule,
    PaymentsModule,
    ModerationModule,
    ReportsModule,
    NotificationsModule,
    KycModule,
    AdminModule,
    LgpdModule
  ],
})
export class AppModule {}
