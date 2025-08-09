import { Pool } from 'pg';
import { validateQuery } from '../lib/validation';

class DatabaseService {
  private pool: Pool;
  
  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }

  public async query(queryText: string, params?: any[]): Promise<any> {
    validateQuery(queryText);
    const client = await this.pool.connect();
    try {
      const res = await client.query(queryText, params);
      return res.rows;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    } finally {
      client.release();
    }
  }

  public async close(): Promise<void> {
    await this.pool.end();
  }
}

export default new DatabaseService();