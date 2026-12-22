export interface EmailJob {
  channel: 'email';
  to: string;
  subject: string;
  body: string;
}

export interface SmsJob {
  channel: 'sms';
  to: string;
  body: string;
}

export interface ChannelJob {
  idempotencyKey: string; // dedupe
  endpointId: string; // which endpoint to send to
  subscriberId: string; // for logging/tracing
  payload: ChannelPayload; // what to send (see below)
  attempt: number; // retry count
}
