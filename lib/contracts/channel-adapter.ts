import type { ChannelJob } from './channel-job';
import type { SendResult } from './send-result';
import { ChannelName } from './channel';

export interface ChannelAdapter {
  readonly channel: ChannelName;
  send(job: ChannelJob): Promise<SendResult>;
}
