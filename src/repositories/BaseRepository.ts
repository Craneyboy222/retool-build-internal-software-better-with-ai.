import { Pool, QueryResult } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  protected async query(sql: string, params: any[]): Promise<QueryResult<T>> {
    try {
      return await this.pool.query(sql, params);
    } catch (error) {
      console.error('Database query error:', error);
      throw new Error('Database error');
    }
  }

  // Additional utility methods common to all repositories can be added here
}