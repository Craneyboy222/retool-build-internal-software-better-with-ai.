import { Pool } from 'pg';

export const createDbPool = () => {
  return new Pool({
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  });
};

export const addIndexes = async (pool: Pool) => {
  const client = await pool.connect();
  try {
    await client.query('CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_tools_created_by ON tools(created_by);');
  } finally {
    client.release();
  }
};

export const splitAndLazyLoad = () => {
  // Code splitting and lazy loading configuration for React
};