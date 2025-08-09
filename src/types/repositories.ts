/* Repository types */
import { QueryResult } from './database';

export interface UserRepository {
  findById(id: number): Promise<QueryResult>;
  findByUsername(username: string): Promise<QueryResult>;
  create(user: any): Promise<QueryResult>;
}

export interface ToolRepository {
  findById(id: number): Promise<QueryResult>;
  findAll(): Promise<QueryResult>;
  create(tool: any): Promise<QueryResult>;
  update(id: number, tool: any): Promise<QueryResult>;
  delete(id: number): Promise<QueryResult>;
}