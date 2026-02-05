import { Request, Response, NextFunction } from 'express';
import { validate, ValidationError } from 'class-validator';
import { plainToInstance } from 'class-transformer';

// Indicates which part of the request should be validated.
type Source = 'body' | 'query' | 'params';

/* 
Factory function that returns an Express middleware for validating incoming
 requests against a given DTO class using class-validator.
 - `dtoClass`: The DTO class that defines validation rules.
 - `source`: Where to read data from (req.body, req.query, or req.params).
 */
export function validateDto(dtoClass: any, source: Source = 'body') {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Convert the plain request data into an instance of the DTO class.
    const dto = plainToInstance(dtoClass, req[source]);

    // Validate the DTO instance using class-validator, stripping out any
    // properties that are not defined in the DTO (whitelist: true).
    const errors: ValidationError[] = await validate(dto, { whitelist: true });

    if (errors.length > 0) {
      // Flatten and collect human-readable validation error messages.
      const errorMessages = errors.flatMap(error => Object.values(error.constraints || {}));
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errorMessages
      });
    }

    if (source === 'body') {
      // For body, directly replace req.body with the validated DTO instance.
      req.body = dto;
    } else {
      // For query/params, redefine the corresponding property on the request
      // to hold the validated DTO instance.
      Object.defineProperty(req, source, {
        value: dto,
        writable: true,
        configurable: true,
      });
    }
    next();

  }
}