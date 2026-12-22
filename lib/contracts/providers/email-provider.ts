import { EmailPayload } from '../payloads/email';
import { ProviderResult } from '../provider-result';

export abstract class EmailProvider {
  abstract send(input: EmailPayload): Promise<ProviderResult>;
}
