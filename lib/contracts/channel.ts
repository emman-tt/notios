
export type ChannelName = 'webpush' | 'email' | 'sms';

export type ChannelJob =
  | { channel: 'webpush'; payload: WebPushPayload; /* + common fields */ }
  | { channel: 'email';   payload: EmailPayload;   /* + common fields */ }
  | { channel: 'sms';     payload: SmsPayload;     /* + common fields */ };


