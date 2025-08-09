import { Pool } from 'pg';
import { Category } from '../models/Category';

export class CategoryRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<Category | null> {
    try {
      const result = await this.pool.query('SELECT * FROM categories WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding category by ID:', error);
      throw new Error('Database error');
    }
  }

  async createCategory(name: string): Promise<Category> {
    try {
      const result = await this.pool.query(
        'INSERT INTO categories (name) VALUES ($1) RETURNING *',
        [name]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating category:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting categories can be added here
}