import { Pool } from 'pg';
import { Category } from '../models/category';
import { Logger } from '../utils/logger';

const pool = new Pool();

export const createCategory = async (name: string): Promise<Category> => {
  try {
    const { rows } = await pool.query('INSERT INTO categories (name) VALUES ($1) RETURNING *', [name]);
    return rows[0];
  } catch (error) {
    Logger.error('Error creating category:', error);
    throw new Error('Could not create category');
  }
};

export const getCategoryById = async (id: number): Promise<Category | null> => {
  try {
    const { rows } = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
    return rows[0] || null;
  } catch (error) {
    Logger.error('Error fetching category by ID:', error);
    throw new Error('Could not fetch category');
  }
};
