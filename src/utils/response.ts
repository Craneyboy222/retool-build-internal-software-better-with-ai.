import { Response } from 'express';

export const sendSuccess = (res: Response, data: any, message: string = 'Success') => {
  return res.status(200).json({ message, data });
};

export const sendError = (res: Response, error: any, statusCode: number = 500) => {
  const message = error.message || 'Internal Server Error';
  return res.status(statusCode).json({ message, error });
};