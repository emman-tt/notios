export interface EmailAddress {
  channel: 'email';
  email: string;
}

export interface SmsAddress {
  channel: 'sms';
  phone: string;
}

export interface WebPushAddress {
  channel: 'webpush';
  subscription: {
    endpoint: string;
    expirationTime?: number | null;
    keys?: {
      p256dh: string;
      auth: string;
    };
  };
}

export type EndpointAddress = EmailAddress | SmsAddress | WebPushAddress;
