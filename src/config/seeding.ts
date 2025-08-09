/* Seeding configuration */
import pool from './database';

export const seedDatabase = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Add seeding queries here
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};