import { Pool } from 'pg';

export const createConnectionPool = () => {
  return new Pool({
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  });
};

export const pool = createConnectionPool();