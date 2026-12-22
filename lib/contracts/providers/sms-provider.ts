import type { SmsPayload } from '../payloads/sms';
import { ProviderResult } from '../provider-result';
export abstract class SmsProvider {
  abstract send(job: SmsPayload): Promise<ProviderResult>;
}
