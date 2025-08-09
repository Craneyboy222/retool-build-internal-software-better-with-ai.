/* Seeding utilities */
import { query } from './database';

export const seedDatabase = async () => {
  try {
    console.log('Seeding database...');
    await query(`INSERT INTO example (name) VALUES ($1) ON CONFLICT DO NOTHING;`, ['Sample Data']);
    console.log('Seeding completed.');
  } catch (err) {
    console.error('Seeding error:', err);
    throw err;
  }
};