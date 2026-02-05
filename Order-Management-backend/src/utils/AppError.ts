import { ErrorCode, ERROR_MESSAGES } from "../constants/error-codes.constants";

export class AppError extends Error {
  statusCode: number;
  errorCode: ErrorCode;
  isOperational: boolean;

  constructor(
    errorCode: ErrorCode,
    statusCode: number,
    message?: string
  ) {

    super(message || ERROR_MESSAGES[errorCode]);
    
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}