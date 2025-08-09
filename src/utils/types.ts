export interface User {
  id: number;
  username: string;
  password_hash: string;
  role: string;
}

export interface Tool {
  id: number;
  name: string;
  created_by: number;
  created_at: Date;
}

export interface Connection {
  id: number;
  tool_id: number;
  type: string;
  config: object;
}

export interface Log {
  id: number;
  tool_id: number;
  action: string;
  timestamp: Date;
}