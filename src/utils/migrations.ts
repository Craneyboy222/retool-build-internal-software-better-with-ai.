/* Migration utilities */
import { query } from './database';

export const runMigrations = async () => {
  try {
    console.log('Running migrations...');
    // Example migration
    await query(`CREATE TABLE IF NOT EXISTS example (id SERIAL PRIMARY KEY, name VARCHAR(100));`);
    console.log('Migrations completed.');
  } catch (err) {
    console.error('Migration error:', err);
    throw err;
  }
};