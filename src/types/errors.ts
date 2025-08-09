/* Error types */

/**
 * Base error interface.
 */
export interface AppError {
  message: string;
  code: string;
  details?: string;
}

/**
 * Authentication error interface.
 */
export interface AuthError extends AppError {
  code: 'AUTH_ERROR';
}

/**
 * Database error interface.
 */
export interface DatabaseError extends AppError {
  code: 'DB_ERROR';
}

/**
 * API error interface.
 */
export interface APIError extends AppError {
  code: 'API_ERROR';
}