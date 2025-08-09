import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateJWT, authorizeRole } from '../middleware/auth';
import { OrderService } from '../services/OrderService';
import { Logger } from '../utils/Logger';

const router = express.Router();
const orderService = new OrderService();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    Logger.error('Validation errors', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/orders - Retrieve list of orders
router.get('/', authenticateJWT, authorizeRole(['admin', 'manager']), async (req: Request, res: Response) => {
  try {
    const orders = await orderService.getAllOrders();
    res.json(orders);
  } catch (error) {
    Logger.error('Error retrieving orders', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/orders - Create a new order
router.post(
  '/',
  authenticateJWT,
  authorizeRole(['admin', 'manager']),
  body('productId').isInt().withMessage('Product ID must be an integer'),
  body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { productId, quantity } = req.body;
      const order = await orderService.createOrder(productId, quantity);
      res.status(201).json(order);
    } catch (error) {
      Logger.error('Error creating order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// GET /api/orders/:id - Retrieve a specific order
router.get(
  '/:id',
  authenticateJWT,
  authorizeRole(['admin', 'manager']),
  param('id').isInt().withMessage('Order ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const order = await orderService.getOrderById(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      Logger.error('Error retrieving order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// PUT /api/orders/:id - Update a specific order
router.put(
  '/:id',
  authenticateJWT,
  authorizeRole(['admin', 'manager']),
  param('id').isInt().withMessage('Order ID must be an integer'),
  body('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const { quantity } = req.body;
      const order = await orderService.updateOrder(orderId, { quantity });
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      Logger.error('Error updating order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// DELETE /api/orders/:id - Delete a specific order
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRole(['admin']),
  param('id').isInt().withMessage('Order ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const success = await orderService.deleteOrder(orderId);
      if (!success) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(204).send();
    } catch (error) {
      Logger.error('Error deleting order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
