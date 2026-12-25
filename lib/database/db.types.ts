import {
  deliveryEvents,
  endpoints,
  idempotencyKeys,
  suscribers,
} from './db.schema';

export type Suscriber = typeof suscribers.$inferSelect;
export type Endpoint = typeof endpoints.$inferSelect;
export type EndpointChannel = Endpoint['channel'];
export type EndpointStatus = Endpoint['status'];
export type EndpointAddress = Endpoint['address'];
export type IdempotencyKey = typeof idempotencyKeys.$inferSelect;
export type DeliveryEvent = typeof deliveryEvents.$inferSelect;
