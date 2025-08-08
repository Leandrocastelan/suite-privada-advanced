import nodemailer from 'nodemailer';

export class NotificationsService {
  private transporter: any;
  private from: string;
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 1025),
      secure: false,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
    });
    this.from = process.env.MAIL_FROM || 'noreply@suite.local';
  }

  async send(to: string, subject: string, html: string) {
    return this.transporter.sendMail({ from: this.from, to, subject, html });
  }
}
