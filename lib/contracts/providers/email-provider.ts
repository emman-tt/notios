import { EmailPayload } from '../payloads/email';
import { ProviderResult } from '../provider-result';

export interface EmailSendInput extends EmailPayload {
  idempotencyKey: string;
}

export abstract class EmailProvider {
  abstract send(input: EmailSendInput): Promise<ProviderResult>;
}
