import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';

export class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<AuditLog | null> {
    try {
      const result = await this.pool.query('SELECT * FROM audit_logs WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding audit log by ID:', error);
      throw new Error('Database error');
    }
  }

  async createAuditLog(action: string, userId: number): Promise<AuditLog> {
    try {
      const result = await this.pool.query(
        'INSERT INTO audit_logs (action, user_id) VALUES ($1, $2) RETURNING *',
        [action, userId]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for querying audit logs can be added here
}