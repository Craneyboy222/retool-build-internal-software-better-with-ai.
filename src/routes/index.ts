import express from 'express';
import apiRoutes from './api';
import authRoutes from './auth';

const router = express.Router();

// Main route
router.get('/', (req, res) => {
  res.send('Welcome to the Internal Tools Application API');
});

// API Routes
router.use('/api', apiRoutes);

// Auth Routes
router.use('/auth', authRoutes);

export default router;