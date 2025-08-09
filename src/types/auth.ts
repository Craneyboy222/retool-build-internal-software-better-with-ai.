/* Authentication types */

/**
 * Represents a login request.
 */
export interface LoginRequest {
  username: string;
  password: string;
}

/**
 * Represents a login response.
 */
export interface LoginResponse {
  token: string;
  user: User;
}

/**
 * JWT Payload interface.
 */
export interface JWTPayload {
  userId: number;
  username: string;
  role: UserRole;
  iat: number;
  exp: number;
}