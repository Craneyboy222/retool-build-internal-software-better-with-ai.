import { Request, Response } from 'express';
import { executeToolLogic } from '../services/toolExecutionService';
import { validateToolId } from '../validators/toolValidator';

export const executeTool = async (req: Request, res: Response) => {
  try {
    validateToolId(req.params.id);
    const result = await executeToolLogic(req.params.id, req.body);
    return res.status(200).json(result);
  } catch (error) {
    console.error('Error executing tool:', error);
    return res.status(400).json({ error: error.message });
  }
};