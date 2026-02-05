
export interface ErrorResponse {
    success: false;
    message: string;
    error: string;
  }
  
  // Map error codes to user-friendly messages
  const ERROR_MESSAGES: Record<string, string> = {
    // Auth errors
    UNAUTHORIZED: "Please log in to continue",
    INVALID_CREDENTIALS: "Invalid email or password",
    TOKEN_EXPIRED: "Your session has expired. Please log in again",
    
    // User errors
    USER_NOT_FOUND: "User not found",
    USER_ALREADY_EXISTS: "An account with this email already exists",
    
    // Validation errors
    VALIDATION_ERROR: "Please check your input and try again",
    INVALID_INPUT: "Invalid data provided",
    
    // Resource errors
    NOT_FOUND: "The requested resource was not found",
    FORBIDDEN: "You don't have permission to access this resource",
    
    // Server errors
    INTERNAL_SERVER_ERROR: "Something went wrong. Please try again later",
    ERR_BAD_RESPONSE: "Something went wrong. Please try again later",
    SERVICE_UNAVAILABLE: "Service temporarily unavailable. Please try again later",
    
  };
  
  export const getErrorMessage = (errorCode: string, fallbackMessage?: string): string => {
    return ERROR_MESSAGES[errorCode] || fallbackMessage || "An unexpected error occurred";
  };
  
  export const mapApiError = (error: any): string => {
    console.log(error)
    // Check if it's our structured error response
    if (error.response?.data?.error) {
      const errorCode = error.response.data.error;
      const serverMessage = error.response.data.message;
      
      return getErrorMessage(errorCode, serverMessage);
    }
    
    // Handle network errors
    if (error.message === "Network Error") {
      return "Network error. Please check your connection";
    }
    
    return "An unexpected error occurred";
  };