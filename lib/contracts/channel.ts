import { EmailPayload } from './payloads/email';
import { SmsPayload } from './payloads/sms';
import { WebPushPayload } from './payloads/webpush';

export type ChannelName = 'webpush' | 'email' | 'sms';

interface JobBase {
  idempotencyKey: string;
  endpointId: string;
  subscriberId: string;
  attempt: number;
}

export type ChannelJob =
  | (JobBase & {
      channel: 'webpush';
      payload: WebPushPayload; /* + common fields */
    })
  | (JobBase & {
      channel: 'email';
      payload: EmailPayload; /* + common fields */
    })
  | (JobBase & { channel: 'sms'; payload: SmsPayload /* + common fields */ });
