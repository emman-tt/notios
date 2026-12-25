import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './lib/database/db.schema.ts',
  out: './lib/database/drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
