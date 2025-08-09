import { Request, Response } from 'express';
import { getTools, createTool, getToolById, updateTool, deleteTool } from '../services/toolService';
import { validateTool, validateToolId } from '../validators/toolValidator';

export const getAllTools = async (req: Request, res: Response) => {
  try {
    const tools = await getTools();
    return res.status(200).json(tools);
  } catch (error) {
    console.error('Error fetching tools:', error);
    return res.status(500).json({ error: error.message });
  }
};

export const createNewTool = async (req: Request, res: Response) => {
  try {
    validateTool(req.body);
    const tool = await createTool(req.body);
    return res.status(201).json(tool);
  } catch (error) {
    console.error('Error creating tool:', error);
    return res.status(400).json({ error: error.message });
  }
};

export const getTool = async (req: Request, res: Response) => {
  try {
    validateToolId(req.params.id);
    const tool = await getToolById(req.params.id);
    return res.status(200).json(tool);
  } catch (error) {
    console.error('Error fetching tool:', error);
    return res.status(404).json({ error: error.message });
  }
};

export const updateToolById = async (req: Request, res: Response) => {
  try {
    validateToolId(req.params.id);
    validateTool(req.body);
    const tool = await updateTool(req.params.id, req.body);
    return res.status(200).json(tool);
  } catch (error) {
    console.error('Error updating tool:', error);
    return res.status(400).json({ error: error.message });
  }
};

export const deleteToolById = async (req: Request, res: Response) => {
  try {
    validateToolId(req.params.id);
    await deleteTool(req.params.id);
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting tool:', error);
    return res.status(400).json({ error: error.message });
  }
};