import type { EndpointAddress } from '../../contracts/address';

export interface RegisterDto {
  subscriberId: string;
  address: EndpointAddress;
}
