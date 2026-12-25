import {
  date,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import type { EndpointAddress } from '../contracts/address';
import type { ChannelName } from '../contracts/channel';
import type { EndpointStatus } from '../contracts/endpoint';
import type { SendResult } from '../contracts/send-result';

export const suscribers = pgTable('suscribers', {
  id: text('id').primaryKey(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .$onUpdate(() => new Date())
    .notNull()
    .defaultNow(),
});

export const endpoints = pgTable('endpoints', {
  id: uuid('id').primaryKey().defaultRandom(),
  suscriberId: text('suscriber_id')
    .notNull()
    .references(() => suscribers.id, {
      onDelete: 'cascade',
    }),
  channel: text('channel').$type<ChannelName>().notNull(),
  address: jsonb('address').$type<EndpointAddress>().notNull(),
  status: text().$type<EndpointStatus>().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  lastDeliveredAt: timestamp('last_delivered_at', { withTimezone: true }),
});

export const idempotencyKeys = pgTable('idempotency_keys', {
  key: text('key').primaryKey(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  expiredAt: timestamp('expired_at', { withTimezone: true }).notNull(),
});

export const deliveryEvents = pgTable('delivery_events', {
  id: uuid('id').primaryKey().defaultRandom(),
  idempotencyKey: text('idempotency_key').notNull(),
  channel: text('channel').$type<ChannelName>().notNull(),
  endpointId: uuid('endpoint_id').notNull(),
  status: text('status').$type<SendResult['status']>().notNull(),
  providerId: text('provider_id'),
  latencyMs: integer('latency_ms'),
  attempt: integer('attempt').notNull(),
  errorCode: text('error_code'),
  ts: timestamp('ts', { withTimezone: true }).notNull().defaultNow(),
});
