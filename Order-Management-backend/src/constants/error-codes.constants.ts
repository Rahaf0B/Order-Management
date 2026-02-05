
export enum ErrorCode {
    // Auth errors
    UNAUTHORIZED = 'UNAUTHORIZED',
    INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
    TOKEN_EXPIRED = 'TOKEN_EXPIRED',
    TOKEN_INVALID = 'TOKEN_INVALID',
    
    // User errors
    USER_NOT_FOUND = 'USER_NOT_FOUND',
    USER_ALREADY_EXISTS = 'USER_ALREADY_EXISTS',
    
    // Validation errors
    VALIDATION_ERROR = 'VALIDATION_ERROR',
    INVALID_INPUT = 'INVALID_INPUT',
    MISSING_REQUIRED_FIELDS = 'MISSING_REQUIRED_FIELDS',
    PASSWORDS_DO_NOT_MATCH = 'PASSWORDS_DO_NOT_MATCH',
    
    // Resource errors
    NOT_FOUND = 'NOT_FOUND',
    FORBIDDEN = 'FORBIDDEN',
    
    // Server errors
    INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
    SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
    DATABASE_ERROR = 'DATABASE_ERROR',
    
  }
  
  // Default messages for each error code
  export const ERROR_MESSAGES: Record<ErrorCode, string> = {
    // Auth errors
    [ErrorCode.UNAUTHORIZED]: 'Authentication required',
    [ErrorCode.INVALID_CREDENTIALS]: 'Invalid email or password',
    [ErrorCode.TOKEN_EXPIRED]: 'Token has expired',
    [ErrorCode.TOKEN_INVALID]: 'Invalid token provided',
    [ErrorCode.PASSWORDS_DO_NOT_MATCH]:  'Passwords do not match',
    
    // User errors
    [ErrorCode.USER_NOT_FOUND]: 'User not found',
    [ErrorCode.USER_ALREADY_EXISTS]: 'User with this email already exists',
    
    // Validation errors
    [ErrorCode.VALIDATION_ERROR]: 'Validation failed',
    [ErrorCode.INVALID_INPUT]: 'Invalid input provided',
    [ErrorCode.MISSING_REQUIRED_FIELDS]: 'Required fields are missing',
    
    // Resource errors
    [ErrorCode.NOT_FOUND]: 'Resource not found',
    [ErrorCode.FORBIDDEN]: 'Access forbidden',
    
    // Server errors
    [ErrorCode.INTERNAL_SERVER_ERROR]: 'Internal server error',
    [ErrorCode.SERVICE_UNAVAILABLE]: 'Service unavailable',
    [ErrorCode.DATABASE_ERROR]: 'Database operation failed',
  };