// src/services/sms.ts
// Using require to avoid Twilio v6 ESM/CJS interop issues with strict TS
// eslint-disable-next-line @typescript-eslint/no-require-imports
const twilio = require('twilio') as (accountSid: string, authToken: string) => TwilioClient;

interface TwilioClient {
  messages: {
    create(opts: { to: string; from: string; body: string }): Promise<void>;
  };
}

export class TwilioService {
  private client: TwilioClient;
  private from: string;

  constructor() {
    const accountSid = process.env.TWILIO_ACCOUNT_SID || '';
    const authToken = process.env.TWILIO_AUTH_TOKEN || '';
    this.from = process.env.TWILIO_PHONE_NUMBER || '';
    this.client = twilio(accountSid, authToken);
  }

  async sendMessage({ to, body }: { to: string; body: string }): Promise<void> {
    await this.client.messages.create({
      to,
      from: this.from,
      body,
    });
  }
}
