import { Injectable } from '@nestjs/common';
import { IdempotencyRepository } from './idempotency.repository';

// How long a recorded key stays fresh before it can be used again.
const TTL_MS = 24 * 60 * 60 * 1000;

@Injectable()
export class IdempotencyService {
  constructor(private readonly repo: IdempotencyRepository) {}

  async checkAndRecord(key: string): Promise<{ isNew: boolean }> {
    const now = new Date();

    // An expired key should behave like it was never seen.
    await this.repo.deleteIfExpired(key, now);

    const expiresAt = new Date(now.getTime() + TTL_MS);
    const isNew = await this.repo.claim(key, expiresAt);

    return { isNew };
  }
}
