import { UserAlreadyExistsError, PasswordsNotMatchError, InvalidCredentialsError } from "../../../utils/errors";
import { UserRepository } from "../user.repository";
import bcrypt from "bcrypt";


export class UserValidator {
    constructor(private userRepo: UserRepository) { }

    /**
     * Validates that an email address is not already registered in the system.
     * @param email - The email address to check for uniqueness.
     * @throws UserAlreadyExistsError if the email is already in use.
     */
    async validateEmailNotExists(email: string): Promise<void> {
        const existingUser = await this.userRepo.findByEmail(email);
        if (existingUser) {
            throw new UserAlreadyExistsError()

        }
    }

    /**
     * Validates that a password and its confirmation match.
     * @param password - The original password.
     * @param confirmPassword - The password confirmation to compare against.
     * @throws PasswordsNotMatchError if the passwords do not match.
     */
    validatePasswordsMatch(password: string, confirmPassword: string): void {
        if (password !== confirmPassword) {
            throw new PasswordsNotMatchError()
        }
    }

    /**
     * Validates a plain text password against a hashed password.
     * Uses bcrypt to securely compare the passwords without exposing the hash.
     * @param plainPassword - The plain text password to validate.
     * @param hashedPassword - The hashed password to compare against.
     * @throws InvalidCredentialsError if the password doesn't match.
     */
    async validatePassword(plainPassword: string, hashedPassword: string): Promise<void> {
        const isPasswordValid = await bcrypt.compare(plainPassword, hashedPassword);
        if (!isPasswordValid) {
            throw new InvalidCredentialsError()
        }
    }


}