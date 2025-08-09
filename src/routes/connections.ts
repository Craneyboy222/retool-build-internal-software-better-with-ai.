import express from 'express';
import { createConnection, getConnections } from '../controllers/connectionController';
import { authenticateToken } from '../middlewares/authenticate';
import { validateConnectionData } from '../middlewares/validators';

const router = express.Router();

// POST /api/connections
router.post('/', authenticateToken, validateConnectionData, createConnection);

// GET /api/connections
router.get('/', authenticateToken, getConnections);

export default router;