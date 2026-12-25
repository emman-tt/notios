import { IdempotencyRepository } from '../idempotency.repository';
import { IdempotencyService } from '../idempotency.service';

describe('IdempotencyService', () => {
  let repo: jest.Mocked<
    Pick<IdempotencyRepository, 'insertIfAbsent' | 'deleteIfExpired'>
  >;
  let service: IdempotencyService;

  beforeEach(() => {
    repo = {
      insertIfAbsent: jest.fn(),
      deleteIfExpired: jest.fn(),
    };
    service = new IdempotencyService(repo as unknown as IdempotencyRepository);
  });

  it('returns isNew true when the key is inserted', async () => {
    repo.insertIfAbsent.mockResolvedValue(true);

    await expect(service.checkAndRecord('key-1')).resolves.toEqual({
      isNew: true,
    });
  });

  it('returns isNew false when the key already exists', async () => {
    repo.insertIfAbsent.mockResolvedValue(false);

    await expect(service.checkAndRecord('key-1')).resolves.toEqual({
      isNew: false,
    });
  });

  it('clears expired keys and records with a 24h TTL', async () => {
    const before = Date.now();
    repo.insertIfAbsent.mockResolvedValue(true);

    await service.checkAndRecord('key-1');

    const now = repo.deleteIfExpired.mock.calls[0][1];
    expect(repo.deleteIfExpired).toHaveBeenCalledWith('key-1', now);
    expect(now.getTime()).toBeGreaterThanOrEqual(before);

    const expiresAt = repo.insertIfAbsent.mock.calls[0][1];
    expect(expiresAt.getTime() - now.getTime()).toBe(24 * 60 * 60 * 1000);
  });
});
