import type { Endpoint } from '../../database/db.types';
import { EndpointRepository } from './endpoint.repository';
import { RegistryService } from './registry.service';
import { SuscriberRepository } from './suscriber.repository';

describe('RegistryService', () => {
  const input = {
    subscriberId: 'sub-1',
    address: { channel: 'email' as const, email: 'User@Example.com' },
  };
  const endpoint = {
    id: 'ep-1',
    suscriberId: 'sub-1',
    channel: 'email',
    address: { channel: 'email', email: 'user@example.com' },
    status: 'active',
    createdAt: new Date(),
    lastDeliveredAt: null,
  } satisfies Endpoint;

  let suscribers: jest.Mocked<Pick<SuscriberRepository, 'findById' | 'insert'>>;
  let endpoints: jest.Mocked<
    Pick<
      EndpointRepository,
      | 'findByAddress'
      | 'insert'
      | 'setStatus'
      | 'setAddress'
      | 'listActive'
      | 'markDelivered'
    >
  >;
  let service: RegistryService;

  beforeEach(() => {
    suscribers = {
      findById: jest.fn(),
      insert: jest.fn(),
    };
    endpoints = {
      findByAddress: jest.fn(),
      insert: jest.fn(),
      setStatus: jest.fn(),
      setAddress: jest.fn(),
      listActive: jest.fn(),
      markDelivered: jest.fn(),
    };
    service = new RegistryService(
      suscribers as unknown as SuscriberRepository,
      endpoints as unknown as EndpointRepository,
    );
  });

  describe('register', () => {
    it('creates the subscriber and endpoint when missing', async () => {
      suscribers.findById.mockResolvedValue(null);
      endpoints.findByAddress.mockResolvedValue(null);
      endpoints.insert.mockResolvedValue(endpoint);

      await expect(service.register(input)).resolves.toBe(endpoint);

      expect(suscribers.insert).toHaveBeenCalledWith('sub-1');
      expect(endpoints.findByAddress).toHaveBeenCalledWith(
        'sub-1',
        'email',
        'user@example.com',
      );
      expect(endpoints.insert).toHaveBeenCalledWith(
        'sub-1',
        'email',
        input.address,
      );
    });

    it('refreshes an existing endpoint and reactivates it', async () => {
      const invalid = { ...endpoint, status: 'invalid' as const };
      suscribers.findById.mockResolvedValue({} as never);
      endpoints.findByAddress.mockResolvedValue(invalid);

      await expect(service.register(input)).resolves.toEqual({
        ...invalid,
        status: 'active',
        address: input.address,
      });

      expect(suscribers.insert).not.toHaveBeenCalled();
      expect(endpoints.setStatus).toHaveBeenCalledWith('ep-1', 'active');
      expect(endpoints.setAddress).toHaveBeenCalledWith('ep-1', input.address);
    });
  });

  it('resolveEndpoints returns active endpoints', async () => {
    endpoints.listActive.mockResolvedValue([endpoint]);

    await expect(service.resolveEndpoints('sub-1', 'email')).resolves.toEqual([
      endpoint,
    ]);
    expect(endpoints.listActive).toHaveBeenCalledWith('sub-1', 'email');
  });

  it('markEndpointInvalid sets status to invalid', async () => {
    await service.markEndpointInvalid('ep-1');
    expect(endpoints.setStatus).toHaveBeenCalledWith('ep-1', 'invalid');
  });

  it('markEndpointDelivered marks last delivered', async () => {
    await service.markEndpointDelivered('ep-1');
    expect(endpoints.markDelivered).toHaveBeenCalledWith('ep-1');
  });
});
