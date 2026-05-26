import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

import { NotificationsGateway } from '../notifications/notifications.gateway';
import { NotificationsService } from '../notifications/notifications.service';

import { EmailOtpModule } from '../email-otp/email-otp.module';

@Module({
  imports: [EmailOtpModule], // ✅ CORRECT

  controllers: [UsersController],

  providers: [
    UsersService,
    NotificationsService,
    NotificationsGateway,
  ],
})
export class UsersModule {}