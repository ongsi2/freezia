import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: Transporter;

  constructor(private readonly configService: ConfigService) {
    this.initializeTransporter();
  }

  private initializeTransporter() {
    const host = this.configService.get('SMTP_HOST', 'smtp.gmail.com');
    const port = this.configService.get('SMTP_PORT', 587);
    const user = this.configService.get('SMTP_USER');
    const pass = this.configService.get('SMTP_PASS');

    if (!user || !pass) {
      this.logger.warn('SMTP credentials not configured. Email sending will be simulated.');
      return;
    }

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });
  }

  async sendVerificationEmail(email: string, name: string, token: string): Promise<boolean> {
    const frontendUrl = this.configService.get('FRONTEND_URL', 'http://localhost:3333');
    const verificationUrl = `${frontendUrl}/auth/verify-email?token=${token}`;

    const subject = '[Freezia] 이메일 인증을 완료해주세요';
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { text-align: center; margin-bottom: 40px; }
          .logo { font-size: 28px; font-weight: bold; color: #6366f1; }
          .content { background: #f8fafc; border-radius: 12px; padding: 32px; margin-bottom: 24px; }
          .button { display: inline-block; background: #6366f1; color: white !important; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; margin: 20px 0; }
          .button:hover { background: #4f46e5; }
          .footer { text-align: center; color: #94a3b8; font-size: 13px; }
          .code { background: #e0e7ff; color: #4338ca; padding: 4px 12px; border-radius: 6px; font-family: monospace; font-size: 16px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">Freezia</div>
          </div>
          <div class="content">
            <h2>안녕하세요, ${name}님!</h2>
            <p>Freezia에 가입해주셔서 감사합니다. 아래 버튼을 클릭하여 이메일 인증을 완료해주세요.</p>
            <div style="text-align: center;">
              <a href="${verificationUrl}" class="button">이메일 인증하기</a>
            </div>
            <p style="color: #64748b; font-size: 14px;">
              버튼이 작동하지 않는 경우, 아래 링크를 브라우저에 직접 붙여넣으세요:<br>
              <a href="${verificationUrl}" style="color: #6366f1; word-break: break-all;">${verificationUrl}</a>
            </p>
            <p style="color: #94a3b8; font-size: 13px; margin-top: 24px;">
              * 이 링크는 24시간 동안 유효합니다.
            </p>
          </div>
          <div class="footer">
            <p>본 메일은 Freezia 회원가입 시 요청된 이메일 인증 메일입니다.</p>
            <p>본인이 요청하지 않은 경우, 이 메일을 무시하셔도 됩니다.</p>
            <p>&copy; 2024 Freezia. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendMail(email, subject, html);
  }

  async sendPasswordResetEmail(email: string, name: string, token: string): Promise<boolean> {
    const frontendUrl = this.configService.get('FRONTEND_URL', 'http://localhost:3333');
    const resetUrl = `${frontendUrl}/auth/reset-password?token=${token}`;

    const subject = '[Freezia] 비밀번호 재설정 요청';
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { text-align: center; margin-bottom: 40px; }
          .logo { font-size: 28px; font-weight: bold; color: #6366f1; }
          .content { background: #f8fafc; border-radius: 12px; padding: 32px; margin-bottom: 24px; }
          .button { display: inline-block; background: #6366f1; color: white !important; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; margin: 20px 0; }
          .footer { text-align: center; color: #94a3b8; font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">Freezia</div>
          </div>
          <div class="content">
            <h2>비밀번호 재설정 요청</h2>
            <p>안녕하세요, ${name}님!</p>
            <p>비밀번호 재설정 요청이 접수되었습니다. 아래 버튼을 클릭하여 새 비밀번호를 설정해주세요.</p>
            <div style="text-align: center;">
              <a href="${resetUrl}" class="button">비밀번호 재설정</a>
            </div>
            <p style="color: #94a3b8; font-size: 13px; margin-top: 24px;">
              * 이 링크는 1시간 동안 유효합니다.<br>
              * 본인이 요청하지 않은 경우, 이 메일을 무시하셔도 됩니다.
            </p>
          </div>
          <div class="footer">
            <p>&copy; 2024 Freezia. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendMail(email, subject, html);
  }

  private async sendMail(to: string, subject: string, html: string): Promise<boolean> {
    const from = this.configService.get('SMTP_FROM', 'Freezia <noreply@freezia.io>');

    if (!this.transporter) {
      // Simulate email sending in development
      this.logger.log(`[DEV] Email would be sent to: ${to}`);
      this.logger.log(`[DEV] Subject: ${subject}`);
      this.logger.debug(`[DEV] HTML content length: ${html.length} chars`);
      return true;
    }

    try {
      await this.transporter.sendMail({
        from,
        to,
        subject,
        html,
      });
      this.logger.log(`Email sent successfully to ${to}`);
      return true;
    } catch (error) {
      this.logger.error(`Failed to send email to ${to}:`, error);
      return false;
    }
  }
}
