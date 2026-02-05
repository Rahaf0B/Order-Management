import { ErrorCode } from '../constants/error-codes.constants';
import { AppError } from './AppError';

export class UnauthorizedError extends AppError {
  constructor(message?: string) {
    super(ErrorCode.UNAUTHORIZED, 401, message);
  }
}

export class InvalidCredentialsError extends AppError {
  constructor(message?: string) {
    super(ErrorCode.INVALID_CREDENTIALS, 401, message);
  }
}

export class UserNotFoundError extends AppError {
  constructor(message?: string) {
    super(ErrorCode.USER_NOT_FOUND, 404, message);
  }
}

export class UserAlreadyExistsError extends AppError {
  constructor(message?: string) {
    super(ErrorCode.USER_ALREADY_EXISTS, 409, message);
  }
}

export class ValidationError extends AppError {
  constructor(message?: string) {
    super(ErrorCode.VALIDATION_ERROR, 400, message);
  }
}

export class PasswordsNotMatchError extends AppError {
    constructor(message?: string) {
      super(ErrorCode.PASSWORDS_DO_NOT_MATCH, 400, message);
    }
  }

export class NotFoundError extends AppError {
  constructor(message?: string) {
    super(ErrorCode.NOT_FOUND, 404, message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message?: string) {
    super(ErrorCode.FORBIDDEN, 403, message);
  }
}

export class InternalServerError extends AppError {
  constructor(message?: string) {
    super(ErrorCode.INTERNAL_SERVER_ERROR, 500, message);
  }
}