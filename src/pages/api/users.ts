import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/auth';
import { Pool } from 'pg';

const pool = new Pool();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      res.status(401).json({ error: 'Authorization token is required.' });
      return;
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      res.status(401).json({ error: 'Invalid token.' });
      return;
    }

    if (req.method === 'GET') {
      const { id } = req.query;

      if (!id) {
        res.status(400).json({ error: 'User ID is required.' });
        return;
      }

      try {
        const client = await pool.connect();
        const result = await client.query('SELECT id, username, role FROM users WHERE id = $1', [id]);
        client.release();

        if (result.rows.length === 0) {
          res.status(404).json({ error: 'User not found.' });
          return;
        }

        res.status(200).json(result.rows[0]);
      } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ error: 'Internal server error.' });
      }
    } else {
      res.setHeader('Allow', ['GET']);
      res.status(405).json({ error: `Method ${req.method} not allowed.` });
    }
  } catch (error) {
    console.error('Error in user API route:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
}