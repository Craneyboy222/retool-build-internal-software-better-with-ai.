/* Database types */

/**
 * Database configuration interface.
 */
export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

/**
 * SQL Database connection config.
 */
export interface SQLDatabaseConfig extends DatabaseConfig {
  type: 'postgres' | 'mysql' | 'sqlite';
}

/**
 * NoSQL Database connection config.
 */
export interface NoSQLDatabaseConfig {
  type: 'mongodb' | 'dynamodb';
  uri: string;
}

/**
 * Unified database connection config.
 */
export type UnifiedDatabaseConfig = SQLDatabaseConfig | NoSQLDatabaseConfig;