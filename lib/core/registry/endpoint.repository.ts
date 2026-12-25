import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { and, eq, sql } from 'drizzle-orm';
import type { EndpointAddress } from '../../contracts/address';
import type { ChannelName } from '../../contracts/channel';
import type { EndpointStatus } from '../../contracts/endpoint';
import { endpoints } from '../../database/db.schema';
import type { Endpoint } from '../../database/db.types';

@Injectable()
export class EndpointRepository {
  constructor(@InjectDrizzle() private db: NodePgDatabase) {}

  async findById(id: string): Promise<Endpoint | null> {
    const [row] = await this.db
      .select()
      .from(endpoints)
      .where(eq(endpoints.id, id));
    return row ?? null;
  }

  async findByAddress(
    subscriberId: string,
    channel: ChannelName,
    identity: string,
  ): Promise<Endpoint | null> {
    // Match on the channel's identity field, not the whole address JSON,
    // so updated metadata (e.g. rotated webpush keys) still finds the endpoint.
    const match =
      channel === 'email'
        ? sql`lower(${endpoints.address}->>'email') = ${identity}`
        : channel === 'sms'
          ? sql`${endpoints.address}->>'phone' = ${identity}`
          : sql`${endpoints.address}->'subscription'->>'endpoint' = ${identity}`;

    const [row] = await this.db
      .select()
      .from(endpoints)
      .where(
        and(
          eq(endpoints.suscriberId, subscriberId),
          eq(endpoints.channel, channel),
          match,
        ),
      );
    return row ?? null;
  }

  async listActive(
    subscriberId: string,
    channel: ChannelName,
  ): Promise<Endpoint[]> {
    return this.db
      .select()
      .from(endpoints)
      .where(
        and(
          eq(endpoints.suscriberId, subscriberId),
          eq(endpoints.channel, channel),
          eq(endpoints.status, 'active'),
        ),
      );
  }

  async insert(
    subscriberId: string,
    channel: ChannelName,
    address: EndpointAddress,
  ): Promise<Endpoint> {
    const [row] = await this.db
      .insert(endpoints)
      .values({
        suscriberId: subscriberId,
        channel,
        address,
        status: 'active',
      })
      .returning();
    return row;
  }

  async setStatus(id: string, status: EndpointStatus): Promise<void> {
    await this.db.update(endpoints).set({ status }).where(eq(endpoints.id, id));
  }

  async setAddress(id: string, address: EndpointAddress): Promise<void> {
    await this.db
      .update(endpoints)
      .set({ address })
      .where(eq(endpoints.id, id));
  }

  async markDelivered(id: string): Promise<void> {
    await this.db
      .update(endpoints)
      .set({ lastDeliveredAt: new Date() })
      .where(eq(endpoints.id, id));
  }
}
