import { Pool } from 'pg';
import { Notification } from '../models/Notification';

export class NotificationRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<Notification | null> {
    try {
      const result = await this.pool.query('SELECT * FROM notifications WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding notification by ID:', error);
      throw new Error('Database error');
    }
  }

  async createNotification(userId: number, message: string): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'INSERT INTO notifications (user_id, message) VALUES ($1, $2) RETURNING *',
        [userId, message]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting notifications can be added here
}