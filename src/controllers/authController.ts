import { Request, Response } from 'express';
import { loginUser } from '../services/authService';
import { validateLogin } from '../validators/authValidator';

export const login = async (req: Request, res: Response) => {
  try {
    validateLogin(req.body);
    const token = await loginUser(req.body);
    return res.status(200).json({ token });
  } catch (error) {
    console.error('Error during login:', error);
    return res.status(401).json({ error: error.message });
  }
};