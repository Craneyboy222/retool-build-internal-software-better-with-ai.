/* Migration configuration */
import { Client } from 'pg';
import { DATABASE_URL } from './env';

export const runMigrations = async () => {
  const client = new Client({ connectionString: DATABASE_URL });
  await client.connect();
  // Run migration queries here
  await client.end();
};