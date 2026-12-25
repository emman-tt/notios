import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './lib/database/db.schema.ts',
  out: './lib/database/migrations',
  dbCredentials: {
    user: process.env.DB_USER!,
    host: process.env.DB_HOST!,
    password: process.env.DB_PASSWORD!,
    port: Number(process.env.DB_PORT!),
    database: process.env.DB_NAME!,
    ssl: false,
  },
});
