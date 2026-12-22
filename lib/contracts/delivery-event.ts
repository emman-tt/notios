import { ChannelName } from './channel';
import type { SendResult } from './send-result';

export interface DeliveryEvent {
  idempotencyKey: string;
  channel: ChannelName;
  endpointId: string;
  status: SendResult['status'];
  providerId?: string;
  latencyMs: number;
  attempt: number;
  errorCode?: string;
  ts: string; // ISO
}
