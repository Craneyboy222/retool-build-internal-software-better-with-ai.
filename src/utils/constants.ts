/* Constants */

export const API_BASE_URL = process.env.API_BASE_URL || 'https://api.example.com';
export const JWT_EXPIRY = '1h';
export const DEFAULT_ROLE = 'user';

export const PERMISSIONS = {
  ADMIN: ['CREATE', 'READ', 'UPDATE', 'DELETE'],
  USER: ['READ'],
};