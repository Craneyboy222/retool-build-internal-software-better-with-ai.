import { Router, Request, Response, NextFunction } from 'express';
import { checkAdmin, validateRequest } from '../middleware/auth';
import { body, param } from 'express-validator';
import { createUser, deleteUser, getUser, updateUser } from '../controllers/adminController';
import { logError } from '../middleware/logging';

const router = Router();

// Middleware to validate and authenticate admin users
router.use(checkAdmin);

// Error handling
router.use(logError);

// Route: Create a new user
// Validation: username - required, password - required, role - required
router.post('/users',
  [
    body('username').isString().notEmpty(),
    body('password').isString().notEmpty(),
    body('role').isIn(['admin', 'user'])
  ],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  }
);

// Route: Get a specific user by ID
// Validation: id - required, must be an integer
router.get('/users/:id',
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await getUser(parseInt(req.params.id));
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }
);

// Route: Update a user by ID
// Validation: id - required, must be an integer
router.put('/users/:id',
  [
    param('id').isInt(),
    body('username').optional().isString(),
    body('password').optional().isString(),
    body('role').optional().isIn(['admin', 'user'])
  ],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updatedUser = await updateUser(parseInt(req.params.id), req.body);
      if (!updatedUser) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.status(200).json(updatedUser);
    } catch (error) {
      next(error);
    }
  }
);

// Route: Delete a user by ID
// Validation: id - required, must be an integer
router.delete('/users/:id',
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await deleteUser(parseInt(req.params.id));
      if (!result) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;
