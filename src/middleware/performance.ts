import { Request, Response, NextFunction } from 'express';

const performanceMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const startHrTime = process.hrtime();
  res.on('finish', () => {
    const elapsedHrTime = process.hrtime(startHrTime);
    const elapsedTimeInMs = elapsedHrTime[0] * 1000 + elapsedHrTime[1] / 1e6;
    console.log(`Request to ${req.path} took ${elapsedTimeInMs}ms`);
  });
  next();
};

export default performanceMiddleware;