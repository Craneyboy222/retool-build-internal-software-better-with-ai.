import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import bcrypt from 'bcrypt';
import session from 'express-session';
import { body, validationResult } from 'express-validator';

// Set security headers
const securityHeaders = helmet();

// CORS configuration
const corsOptions = {
  origin: 'https://yourdomain.com', // Update with your domain
  optionsSuccessStatus: 200
};

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

// Session management
const sessionOptions = {
  secret: 'yourSecret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: true, maxAge: 60000 } // 1 minute
};

// Password hashing
const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

// Input validation
const validateInput = [
  body('username').isLength({ min: 5 }).trim().escape(),
  body('password').isLength({ min: 8 }).trim().escape(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Audit logging function
const auditLog = (req: Request, action: string) => {
  console.log(`User: ${req.user.username}, Action: ${action}, Timestamp: ${new Date().toISOString()}`);
};

// Security middleware
export const securityMiddleware = (app: express.Application) => {
  app.use(securityHeaders);
  app.use(cors(corsOptions));
  app.use(limiter);
  app.use(session(sessionOptions));
  app.use(validateInput);
};

export { hashPassword, auditLog };