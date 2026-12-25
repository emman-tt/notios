import { Injectable } from '@nestjs/common';
import type { EndpointAddress } from '../../contracts/address';
import type { ChannelName } from '../../contracts/channel';
import type { Endpoint } from '../../database/db.types';
import { EndpointRepository } from './endpoint.repository';
import { RegisterDto } from './registry.dto';
import { SuscriberRepository } from './suscriber.repository';

@Injectable()
export class RegistryService {
  constructor(
    private suscriberRepo: SuscriberRepository,
    private endpointRepo: EndpointRepository,
  ) {}

  // The channel-specific value that identifies an endpoint for a subscriber.
  addressIdentity(address: EndpointAddress): string {
    switch (address.channel) {
      case 'webpush':
        return address.subscription.endpoint;
      case 'email':
        return address.email.toLowerCase();
      case 'sms':
        return address.phone;
    }
  }

  async register(data: RegisterDto): Promise<Endpoint> {
    const { subscriberId, address } = data;
    const channel = address.channel;
    const identity = this.addressIdentity(address);

    // The insert is a no-op if the subscriber already exists.
    await this.suscriberRepo.insert(subscriberId);

    const existing = await this.endpointRepo.findByAddress(
      subscriberId,
      channel,
      identity,
    );

    if (!existing) {
      return this.endpointRepo.insert(subscriberId, channel, address);
    }

    // Re-registering an endpoint refreshes its address and brings it back
    // to active if it had been marked invalid/expired.
    if (existing.status !== 'active') {
      await this.endpointRepo.setStatus(existing.id, 'active');
    }
    await this.endpointRepo.setAddress(existing.id, address);
    return { ...existing, address, status: 'active' };
  }

  resolveEndpoints(
    subscriberId: string,
    channel: ChannelName,
  ): Promise<Endpoint[]> {
    return this.endpointRepo.listActive(subscriberId, channel);
  }

  async markEndpointInvalid(id: string): Promise<void> {
    await this.endpointRepo.setStatus(id, 'invalid');
  }

  async markEndpointDelivered(id: string): Promise<void> {
    await this.endpointRepo.markDelivered(id);
  }
}
