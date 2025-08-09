import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { promisify } from 'util';
import { JWT_SECRET, JWT_EXPIRATION } from '../config';

const pool = new Pool();

interface User {
  id: number;
  username: string;
  password_hash: string;
  role: string;
}

export class AuthService {
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
      }

      const client = await pool.connect();
      try {
        const result = await client.query<User>('SELECT * FROM users WHERE username = $1', [username]);
        const user = result.rows[0];

        if (!user) {
          return res.status(401).json({ error: 'Invalid username or password' });
        }

        const passwordMatch = await bcrypt.compare(password, user.password_hash);
        if (!passwordMatch) {
          return res.status(401).json({ error: 'Invalid username or password' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
          expiresIn: JWT_EXPIRATION,
        });

        return res.status(200).json({ token });
      } finally {
        client.release();
      }
    } catch (error) {
      console.error('Error during login:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async authenticate(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Access token is missing' });
    }

    try {
      const decoded = await promisify(jwt.verify)(token, JWT_SECRET) as { id: number, role: string };
      req.user = decoded;
      next();
    } catch (error) {
      console.error('Error during token verification:', error);
      return res.status(403).json({ error: 'Invalid access token' });
    }
  }

  static async validateUserRole(role: string) {
    return (req: Request, res: Response, next: NextFunction) => {
      if (req.user.role !== role) {
        return res.status(403).json({ error: 'Forbidden: insufficient rights' });
      }
      next();
    };
  }
}

// Example of request validation middleware
export function validateLoginRequest(req: Request, res: Response, next: NextFunction) {
  const { username, password } = req.body;

  if (typeof username !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid request data' });
  }

  next();
}

// Example of logging middleware
export function logRequest(req: Request, res: Response, next: NextFunction) {
  console.info(`${req.method} ${req.url}`);
  next();
}