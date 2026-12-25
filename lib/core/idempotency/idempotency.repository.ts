import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { and, eq, lt } from 'drizzle-orm';
import { idempotencyKeys } from '../../database/db.schema';

@Injectable()
export class IdempotencyRepository {
  constructor(@InjectDrizzle() private db: NodePgDatabase) {}

  // Returns a row only when it actually inserted, so the first writer wins
  // without needing a separate read.
  async claim(key: string, expiresAt: Date): Promise<boolean> {
    const inserted = await this.db
      .insert(idempotencyKeys)
      .values({ key, expiredAt: expiresAt })
      .onConflictDoNothing({ target: idempotencyKeys.key })
      .returning();

    return inserted.length > 0;
  }

  // For a cron cleanup, not the hot path.
  async deleteExpired(now: Date): Promise<void> {
    await this.db
      .delete(idempotencyKeys)
      .where(lt(idempotencyKeys.expiredAt, now));
  }

  // Frees an expired key so it can be inserted again.
  async deleteIfExpired(key: string, now: Date): Promise<void> {
    await this.db
      .delete(idempotencyKeys)
      .where(
        and(eq(idempotencyKeys.key, key), lt(idempotencyKeys.expiredAt, now)),
      );
  }
}
