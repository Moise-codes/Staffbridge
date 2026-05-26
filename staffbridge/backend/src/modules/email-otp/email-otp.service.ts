import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailOtpService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  async sendOtp(email: string, otp: string, name: string = 'User') {
    await this.transporter.sendMail({
      from: `${process.env.EMAIL_FROM} <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your StaffBridge OTP Code',
      html: `
        <div style="font-family: Arial; padding: 20px; max-width: 500px;">
          <h2 style="color: #2563eb;">StaffBridge Verification</h2>
          <p>Hello ${name},</p>
          <p>Your OTP verification code is:</p>

          <div style="
            font-size: 32px;
            font-weight: bold;
            letter-spacing: 5px;
            color: #2563eb;
            background: #f3f4f6;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            margin: 20px 0;
          ">
            ${otp}
          </div>

          <p style="color: #666;">This code expires in 1 minute.</p>
          <p style="color: #999; font-size: 12px;">If you didn't request this code, please ignore this email.</p>
        </div>
      `,
    });

    return {
      message: 'OTP sent successfully',
    };
  }
}