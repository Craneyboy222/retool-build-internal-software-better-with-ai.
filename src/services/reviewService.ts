import { Pool } from 'pg';
import { Review } from '../models/review';
import { Logger } from '../utils/logger';

const pool = new Pool();

export const createReview = async (productId: number, userId: number, rating: number, comment: string): Promise<Review> => {
  try {
    const { rows } = await pool.query('INSERT INTO reviews (product_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *', [productId, userId, rating, comment]);
    return rows[0];
  } catch (error) {
    Logger.error('Error creating review:', error);
    throw new Error('Could not create review');
  }
};

export const getReviewsByProductId = async (productId: number): Promise<Review[]> => {
  try {
    const { rows } = await pool.query('SELECT * FROM reviews WHERE product_id = $1', [productId]);
    return rows;
  } catch (error) {
    Logger.error('Error fetching reviews by product ID:', error);
    throw new Error('Could not fetch reviews');
  }
};
