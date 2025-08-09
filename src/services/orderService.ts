import { Request, Response, NextFunction } from 'express';
import { validationResult, body, param } from 'express-validator';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';

// Database Pool Configuration
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

// Define Order type
interface Order {
  id: string;
  userId: number;
  status: string;
  items: string;
  totalAmount: number;
  createdAt: Date;
}

// Middleware for authentication
const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Access token is missing or invalid' });
  }
  jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token is not valid' });
    }
    req.user = user;
    next();
  });
};

// Validate order creation
const validateOrder = [
  body('userId').isInt().withMessage('User ID must be an integer'),
  body('items').isString().withMessage('Items must be a string'),
  body('totalAmount').isFloat({ gt: 0 }).withMessage('Total amount must be greater than zero'),
];

// Create a new order
const createOrder = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { userId, items, totalAmount } = req.body;
  const id = uuidv4();
  const status = 'Pending';
  const createdAt = new Date();

  try {
    const result = await pool.query(
      'INSERT INTO orders (id, user_id, status, items, total_amount, created_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [id, userId, status, items, totalAmount, createdAt]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get order by ID
const getOrderById = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { id } = req.params;

  try {
    const result = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error retrieving order:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Validate order ID
const validateOrderId = [
  param('id').isUUID().withMessage('Order ID must be a valid UUID'),
];

// Export services
export { authenticateJWT, createOrder, getOrderById, validateOrder, validateOrderId };
