/* API types */

/**
 * Represents a tool in the system.
 */
export interface Tool {
  id: number;
  name: string;
  createdBy: number;
  createdAt: string;
}

/**
 * Represents a connection in the system.
 */
export interface Connection {
  id: number;
  toolId: number;
  type: ConnectionType;
  config: Record<string, any>;
}

/**
 * Defines the types of connections.
 */
export type ConnectionType = 'SQL' | 'NoSQL' | 'API';

/**
 * Represents a log entry.
 */
export interface Log {
  id: number;
  toolId: number;
  action: string;
  timestamp: string;
}