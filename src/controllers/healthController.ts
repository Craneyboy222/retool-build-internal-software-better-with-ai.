import { Request, Response } from 'express';

export const healthCheck = (req: Request, res: Response) => {
  try {
    return res.status(200).json({ status: 'OK' });
  } catch (error) {
    console.error('Health check failed:', error);
    return res.status(500).json({ error: 'Service Unavailable' });
  }
};