import { Request, Response } from 'express';
import { getUserDetails } from '../services/userService';
import { validateUserId } from '../validators/userValidator';

export const getUser = async (req: Request, res: Response) => {
  try {
    validateUserId(req.params.id);
    const user = await getUserDetails(req.params.id);
    return res.status(200).json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    return res.status(400).json({ error: error.message });
  }
};