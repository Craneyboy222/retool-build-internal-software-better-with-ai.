/* Model types */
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
  created_at: string;
}

export interface Connection {
  id: number;
  tool_id: number;
  type: string;
  config: any;
}

export interface Log {
  id: number;
  tool_id: number;
  action: string;
  timestamp: string;
}