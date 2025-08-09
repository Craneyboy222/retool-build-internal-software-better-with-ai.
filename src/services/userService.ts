import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';
import { User, Role } from '../types';

const pool = new Pool();

const jwtSecret = process.env.JWT_SECRET || 'your_jwt_secret';

// Register a new user
export const registerUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { username, password, role }: { username: string; password: string; role: Role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await pool.connect();
    try {
      const result = await client.query('INSERT INTO users (username, password_hash, role) VALUES ($1, $2, $3) RETURNING id', [username, hashedPassword, role]);
      const userId = result.rows[0].id;
      res.status(201).json({ userId });
    } finally {
      client.release();
    }
  } catch (error) {
    next(error);
  }
};

// Authenticate user and generate JWT
export const loginUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { username, password }: { username: string; password: string } = req.body;

    const client = await pool.connect();
    try {
      const result = await client.query('SELECT id, password_hash, role FROM users WHERE username = $1', [username]);
      if (result.rowCount === 0) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      const { id, password_hash, role } = result.rows[0];

      const match = await bcrypt.compare(password, password_hash);
      if (!match) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      const token = jwt.sign({ userId: id, role }, jwtSecret, { expiresIn: '1h' });
      res.json({ token });
    } finally {
      client.release();
    }
  } catch (error) {
    next(error);
  }
};

// Middleware for validating JWT and setting user on request
export const authenticateJWT = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, jwtSecret, (err, user) => {
      if (err) {
        return res.sendStatus(403);
      }
      req.user = user;
      next();
    });
  } else {
    res.sendStatus(401);
  }
};

// Get user details
export const getUserDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = parseInt(req.params.id);
    const client = await pool.connect();
    try {
      const result = await client.query('SELECT id, username, role FROM users WHERE id = $1', [userId]);
      if (result.rowCount === 0) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      const user: User = result.rows[0];
      res.json(user);
    } finally {
      client.release();
    }
  } catch (error) {
    next(error);
  }
};
