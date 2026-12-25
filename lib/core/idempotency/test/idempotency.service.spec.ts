import { IDEMPOTENCY_TTL_MS } from '../../../contracts/idempotency';
import { IdempotencyRepository } from '../idempotency.repository';
import { IdempotencyService } from '../idempotency.service';

describe('IdempotencyService', () => {
  let repo: jest.Mocked<Pick<IdempotencyRepository, 'claim'>>;
  let service: IdempotencyService;

  beforeEach(() => {
    repo = {
      claim: jest.fn(),
    };
    service = new IdempotencyService(repo as unknown as IdempotencyRepository);
  });

  it('returns isNew true when the key is claimed', async () => {
    repo.claim.mockResolvedValue(true);

    await expect(service.checkAndRecord('key-1')).resolves.toEqual({
      isNew: true,
    });
  });

  it('returns isNew false when the key already exists', async () => {
    repo.claim.mockResolvedValue(false);

    await expect(service.checkAndRecord('key-1')).resolves.toEqual({
      isNew: false,
    });
  });

  it('claims the key with the contract TTL', async () => {
    const before = Date.now();
    repo.claim.mockResolvedValue(true);

    await service.checkAndRecord('key-1');

    const [key, expiresAt] = repo.claim.mock.calls[0];
    expect(key).toBe('key-1');
    expect(expiresAt.getTime()).toBeGreaterThanOrEqual(
      before + IDEMPOTENCY_TTL_MS,
    );
  });
});
