import { Request, Response, NextFunction } from 'express';
import cors from 'cors';

export function configureCors() {
  const options = {
    origin: ['https://example.com', 'https://another-allowed-origin.com'], // specify allowed origins
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  };
  return cors(options);
}