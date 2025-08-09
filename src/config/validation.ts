/* Validation rules */
import { body, param } from 'express-validator';

export const validateCreateTool = [
  body('name').isString().withMessage('Tool name must be a string').isLength({ min: 1 }).withMessage('Tool name is required'),
  body('config').isJSON().withMessage('Config must be valid JSON'),
];

export const validateUserLogin = [
  body('username').isString().withMessage('Username is required'),
  body('password').isString().withMessage('Password is required'),
];

export const validateToolId = [
  param('id').isInt().withMessage('Tool ID must be an integer'),
];