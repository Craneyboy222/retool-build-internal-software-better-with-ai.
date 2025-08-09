import { Request, Response, NextFunction } from 'express';

export function logging(req: Request, res: Response, next: NextFunction) {
  console.info(`[INFO] ${req.method} - ${req.originalUrl} - ${req.ip}`);
  next();
}