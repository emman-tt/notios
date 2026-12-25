import type { SmsPayload } from '../payloads/sms';
import { ProviderResult } from '../provider-result';

export interface SmsSendInput extends SmsPayload {
  idempotencyKey: string;
}

export abstract class SmsProvider {
  abstract send(input: SmsSendInput): Promise<ProviderResult>;
}
