import { Pool } from 'pg';
import { Order } from '../models/Order';

export class OrderRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<Order | null> {
    try {
      const result = await this.pool.query('SELECT * FROM orders WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding order by ID:', error);
      throw new Error('Database error');
    }
  }

  async createOrder(userId: number, total: number): Promise<Order> {
    try {
      const result = await this.pool.query(
        'INSERT INTO orders (user_id, total) VALUES ($1, $2) RETURNING *',
        [userId, total]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting orders can be added here
}