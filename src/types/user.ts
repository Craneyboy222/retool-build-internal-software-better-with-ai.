/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: number;
  username: string;
  passwordHash: string;
  role: UserRole;
}

/**
 * Defines the roles a user can have.
 */
export type UserRole = 'admin' | 'developer' | 'viewer';