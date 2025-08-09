import { Request, Response } from 'express';
import { getLogs } from '../services/logService';

export const getActivityLogs = async (req: Request, res: Response) => {
  try {
    const logs = await getLogs();
    return res.status(200).json(logs);
  } catch (error) {
    console.error('Error fetching logs:', error);
    return res.status(500).json({ error: error.message });
  }
};