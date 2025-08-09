import { Pool } from 'pg';

export const setupDatabase = async (pool: Pool) => {
  await pool.query('CREATE TEMPORARY TABLE users AS TABLE users WITH NO DATA');
  await pool.query('CREATE TEMPORARY TABLE tools AS TABLE tools WITH NO DATA');
  await pool.query('CREATE TEMPORARY TABLE connections AS TABLE connections WITH NO DATA');
  await pool.query('CREATE TEMPORARY TABLE logs AS TABLE logs WITH NO DATA');
};