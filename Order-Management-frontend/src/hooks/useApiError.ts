import { useState } from 'react';
import { mapApiError } from '../utlis/errorMapper';

/**
 * Custom hook for handling API errors
 * Provides error state and methods to handle and clear errors
 * Uses mapApiError utility to convert API errors into user-friendly messages
 */
export const useApiError = () => {
  const [error, setError] = useState<string | null>(null);

  const handleError = (err: any) => {
    const message = mapApiError(err);
    setError(message);
  };

  const clearError = () => setError(null);

  return { error, handleError, clearError };
};