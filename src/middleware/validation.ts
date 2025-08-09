import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';

export const validateRequest = (method: string) => {
  switch (method) {
    case 'createTool':
      return [
        body('name').exists().withMessage('Name is required'),
      ];
    case 'updateTool':
      return [
        body('name').optional(),
      ];
    case 'login':
      return [
        body('username').exists().withMessage('Username is required'),
        body('password').exists().withMessage('Password is required'),
      ];
    default:
      return [];
  }
};

export const checkValidation = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};