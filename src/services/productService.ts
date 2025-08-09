import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { createLogger, format, transports } from 'winston';

// Initialize PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Initialize Winston logger
const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'app.log' })
  ],
});

// Middleware for request validation
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation error', { errors: errors.array() });
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Middleware for authentication
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Product management service
export const productService = {
  async getTools(req: Request, res: Response) {
    try {
      const { rows } = await pool.query('SELECT * FROM tools WHERE created_by = $1', [req.user.id]);
      res.json(rows);
    } catch (err) {
      logger.error('Error retrieving tools', { error: err });
      res.status(500).send('Server error');
    }
  },

  async createTool(req: Request, res: Response) {
    validateRequest(req, res, async () => {
      const { name } = req.body;
      try {
        const { rows } = await pool.query(
          'INSERT INTO tools (name, created_by) VALUES ($1, $2) RETURNING *',
          [name, req.user.id]
        );
        res.status(201).json(rows[0]);
      } catch (err) {
        logger.error('Error creating tool', { error: err });
        res.status(500).send('Server error');
      }
    });
  },

  async updateTool(req: Request, res: Response) {
    validateRequest(req, res, async () => {
      const { name } = req.body;
      const { id } = req.params;
      try {
        const { rowCount } = await pool.query(
          'UPDATE tools SET name = $1 WHERE id = $2 AND created_by = $3',
          [name, id, req.user.id]
        );
        if (rowCount === 0) return res.status(404).send('Tool not found');
        res.sendStatus(204);
      } catch (err) {
        logger.error('Error updating tool', { error: err });
        res.status(500).send('Server error');
      }
    });
  },

  async deleteTool(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const { rowCount } = await pool.query(
        'DELETE FROM tools WHERE id = $1 AND created_by = $2',
        [id, req.user.id]
      );
      if (rowCount === 0) return res.status(404).send('Tool not found');
      res.sendStatus(204);
    } catch (err) {
      logger.error('Error deleting tool', { error: err });
      res.status(500).send('Server error');
    }
  }
};

// Export middleware
export { authenticateToken, validateRequest };