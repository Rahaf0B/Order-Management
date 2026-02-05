/**
 * Axios API Configuration
 * 
 * This file sets up a centralized axios instance for making HTTP requests
 * to the backend API. It includes configuration for base URL, credentials,
 * and global error handling for authentication failures.
 */

import axios from "axios";

/**
 * Create a configured axios instance for API requests
 * 
 * @property {string} baseURL - The base URL for all API requests.
 * @property {boolean} withCredentials - Enables sending cookies/credentials with cross-origin requests
 */
export const api = axios.create({
  baseURL:  import.meta.env.BE_BASE_URL || "http://localhost:3000/api",
  withCredentials: true, 
});

/**
 * Response Interceptor
 * 
 * Handles global error responses, specifically 401 Unauthorized errors.
 * When a 401 error occurs, it means the user's session has expired or
 * they are not authenticated. This interceptor:
 * 1. Removes the user data from localStorage
 * 2. Redirects to the login page (if not already there)
 * 3. Rejects the promise to allow component-level error handling
 */
api.interceptors.response.use(
  // On successful response, pass it through unchanged
  (response) => response,
  // On error response, handle authentication failures
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("user");
      const currentPath = window.location.pathname;

      if (currentPath !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);
