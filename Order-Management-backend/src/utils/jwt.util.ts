import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config/jwt.config';
import { JwtPayload } from '../interfaces/jwt.interface';

/**
 * Utility class for JWT token operations.
 * Provides static methods for generating, verifying, and decoding JWT tokens.
 */
export class JwtUtil {
    /**
     * Generates a JWT access token with the specified payload.
     * Uses the configured secret and expiration time from jwtConfig.
     * @param payload - The JWT payload containing user information (userId, email, role).
     * @returns A signed JWT token string.
     */
    static generateToken(payload: JwtPayload): string {
        return jwt.sign(payload, jwtConfig.secret, {
          expiresIn: jwtConfig.expiresIn
        }) as string;
      }

  /**
   * Generates a JWT refresh token with the specified payload.
   * Uses a longer expiration time than the access token for token refresh purposes.
   * @param payload - The JWT payload containing user information (userId, email, role).
   * @returns A signed JWT refresh token string.
   */
  static generateRefreshToken(payload: JwtPayload): string {
    return jwt.sign(payload, jwtConfig.secret, {
      expiresIn: jwtConfig.refreshExpiresIn
    });
  }

  /**
   * Verifies and decodes a JWT token.
   * Validates the token signature and expiration time.
   * @param token - The JWT token string to verify.
   * @returns The decoded JWT payload if the token is valid.
   * @throws Error if the token is invalid or expired.
   */
  static verifyToken(token: string): JwtPayload {
    try {
      return jwt.verify(token, jwtConfig.secret) as JwtPayload;
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }

}