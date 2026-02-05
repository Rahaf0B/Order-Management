import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

// Centralized error-handling middleware for the application.
// - If the error is an instance of `AppError`, it returns a structured response
//   with the appropriate status code and custom error information.
// - For all other (unexpected) errors, it logs the error and returns a
//   generic 500 Internal Server Error response.
export const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      error: err.errorCode,
    });
  }

  // Log unexpected errors.
  console.error(err); 

  res.status(500).json({
    success: false,
    message: "Something went wrong",
    error: "INTERNAL_SERVER_ERROR",
  });
};
