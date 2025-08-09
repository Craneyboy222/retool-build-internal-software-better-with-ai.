class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, statusCode: number = 500, isOperational: boolean = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const handleError = (err: any) => {
  if (err.isOperational) {
    console.error('Operational error:', err);
  } else {
    console.error('Critical error:', err);
  }
};

export default AppError;