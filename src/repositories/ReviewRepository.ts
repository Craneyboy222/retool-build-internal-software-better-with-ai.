import { Pool } from 'pg';
import { Review } from '../models/Review';

export class ReviewRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<Review | null> {
    try {
      const result = await this.pool.query('SELECT * FROM reviews WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding review by ID:', error);
      throw new Error('Database error');
    }
  }

  async createReview(productId: number, userId: number, rating: number, comment: string): Promise<Review> {
    try {
      const result = await this.pool.query(
        'INSERT INTO reviews (product_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
        [productId, userId, rating, comment]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting reviews can be added here
}