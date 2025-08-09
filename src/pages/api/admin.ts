import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      res.status(401).json({ error: 'Authorization token is required.' });
      return;
    }

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'admin') {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }

    res.status(200).json({ message: 'Admin access granted.' });
  } catch (error) {
    console.error('Error in admin API route:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
}