import { Injectable } from '@nestjs/common';
import { IDEMPOTENCY_TTL_MS } from '../../contracts/idempotency';
import { IdempotencyRepository } from './idempotency.repository';

@Injectable()
export class IdempotencyService {
  constructor(private readonly repo: IdempotencyRepository) {}

  async checkAndRecord(key: string): Promise<{ isNew: boolean }> {
    const now = new Date();

    const expiresAt = new Date(now.getTime() + IDEMPOTENCY_TTL_MS);
    const isNew = await this.repo.claim(key, expiresAt);

    return { isNew };
  }
}
