// src/services/email.ts
import sgMail from '@sendgrid/mail';
import { config } from '../config';

sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');

export class SendGridService {
  async sendEstimate({ to, subject, html }: { to: string; subject: string; html: string }) {
    const msg = {
      to,
      from: config.emailFrom || 'no-reply@aiesimator.com', // fallback
      subject,
      html,
    };
    await sgMail.send(msg);
  }
}
