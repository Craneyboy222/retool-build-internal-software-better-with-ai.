import { Request, Response } from 'express';
import { createConnection, getConnections } from '../services/connectionService';
import { validateConnection } from '../validators/connectionValidator';

export const createNewConnection = async (req: Request, res: Response) => {
  try {
    validateConnection(req.body);
    const connection = await createConnection(req.body);
    return res.status(201).json(connection);
  } catch (error) {
    console.error('Error creating connection:', error);
    return res.status(400).json({ error: error.message });
  }
};

export const getAllConnections = async (req: Request, res: Response) => {
  try {
    const connections = await getConnections();
    return res.status(200).json(connections);
  } catch (error) {
    console.error('Error fetching connections:', error);
    return res.status(500).json({ error: error.message });
  }
};