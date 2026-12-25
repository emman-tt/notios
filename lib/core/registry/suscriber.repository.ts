import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import { suscribers } from '../../database/db.schema';
import type { Suscriber } from '../../database/db.types';

@Injectable()
export class SuscriberRepository {
  constructor(@InjectDrizzle() private db: NodePgDatabase) {}

  async insert(id: string): Promise<Suscriber> {
    const [row] = await this.db
      .insert(suscribers)
      .values({ id })
      .onConflictDoNothing({
        target: suscribers.id,
      })
      .returning();
    return row;
  }

  async findById(id: string): Promise<Suscriber | null> {
    const [row] = await this.db
      .select()
      .from(suscribers)
      .where(eq(suscribers.id, id));
    return row ?? null;
  }
}
