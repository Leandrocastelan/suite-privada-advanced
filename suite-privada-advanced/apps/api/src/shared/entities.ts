import { User } from '../modules/users/user.entity';
import { Profile } from '../modules/profiles/profile.entity';
import { Message } from '../modules/chat/message.entity';
import { MediaAsset } from '../modules/media/media.entity';
import { Booking } from '../modules/bookings/booking.entity';
import { PaymentLedger } from '../modules/payments/ledger.entity';
import { Report } from '../modules/reports/report.entity';
import { ModerationItem } from '../modules/moderation/moderation.entity';
export const entities = [User, Profile, Message, MediaAsset, Booking, PaymentLedger, Report, ModerationItem];
