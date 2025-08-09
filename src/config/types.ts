/* TypeScript types */
export type UserRole = 'admin' | 'developer' | 'viewer';

export interface User {
  id: number;
  username: string;
  passwordHash: string;
  role: UserRole;
}

export interface Tool {
  id: number;
  name: string;
  createdBy: number;
  createdAt: Date;
}

export interface Connection {
  id: number;
  toolId: number;
  type: string;
  config: Record<string, any>;
}

export interface Log {
  id: number;
  toolId: number;
  action: string;
  timestamp: Date;
}
