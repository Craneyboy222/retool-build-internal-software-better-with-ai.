import { Request, Response } from 'express';
import { getUsageAnalytics } from '../services/analyticsService';

export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const analytics = await getUsageAnalytics();
    return res.status(200).json(analytics);
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return res.status(500).json({ error: error.message });
  }
};