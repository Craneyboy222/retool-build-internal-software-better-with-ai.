import express from 'express';
import toolsRoutes from './tools';
import connectionsRoutes from './connections';

const router = express.Router();

// Tools Routes
router.use('/tools', toolsRoutes);

// Connections Routes
router.use('/connections', connectionsRoutes);

export default router;