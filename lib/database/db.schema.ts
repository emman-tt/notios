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
  channel: text('channel').$type<'webpush' | 'email' | 'sms'>().notNull(),
  address: jsonb('address').$type<EndpointAddress>().notNull(),
  status: text().$type<'active' | 'invalid' | 'expired'>().notNull(),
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
  channel: text('channel').$type<'webpush' | 'email' | 'sms'>().notNull(),
  endpointId: uuid('endpoint_id').notNull(),
  status: text('status')
    .$type<'accepted' | 'invalid' | 'retryable' | 'fatal'>()
    .notNull(),
  providerId: text('provider_id'),
  latencyMs: integer('latency_ms'),
  attempt: integer('attempt').notNull(),
  errorCode: text('error_code'),
  ts: timestamp('ts', { withTimezone: true }).notNull().defaultNow(),
});
