import express from 'express';
import { getTools, createTool, getToolById, updateTool, deleteTool, executeTool } from '../controllers/toolController';
import { authenticateToken } from '../middlewares/authenticate';
import { validateToolId, validateToolData } from '../middlewares/validators';

const router = express.Router();

// GET /api/tools
router.get('/', authenticateToken, getTools);

// POST /api/tools
router.post('/', authenticateToken, validateToolData, createTool);

// GET /api/tools/:id
router.get('/:id', authenticateToken, validateToolId, getToolById);

// PUT /api/tools/:id
router.put('/:id', authenticateToken, validateToolId, validateToolData, updateTool);

// DELETE /api/tools/:id
router.delete('/:id', authenticateToken, validateToolId, deleteTool);

// POST /api/tools/:id/execute
router.post('/:id/execute', authenticateToken, validateToolId, executeTool);

export default router;