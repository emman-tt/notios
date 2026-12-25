import {
  deliveryEvents,
  endpoints,
  idempotencyKeys,
  suscribers,
} from './db.schema';

export type Suscriber = typeof suscribers.$inferSelect;
export type Endpoint = typeof endpoints.$inferSelect;
export type IdempotencyKey = typeof idempotencyKeys.$inferSelect;
export type DeliveryEvent = typeof deliveryEvents.$inferSelect;
