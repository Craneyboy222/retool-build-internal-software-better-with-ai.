/* Environment variables */
import dotenv from 'dotenv';
dotenv.config();

export const ENV = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:pass@localhost:5432/mydb';
export const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret';
export const OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'your-openai-api-key';