import { Module } from '@nestjs/common';
import { EmailOtpService } from './email-otp.service';

@Module({
  providers: [EmailOtpService],
  exports: [EmailOtpService],
})
export class EmailOtpModule {}