import { JwtPayload } from "../../interfaces/jwt.interface";
import { JwtUtil } from "../../utils/jwt.util";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { UserResponseDto } from "./dto/user-response.dto";
import { UserRoleEnum } from "./enums/user.role.enum";
import { UserRepository } from "./user.repository";
import { UserValidator } from "./validators/user.validator";
import { User } from "./user.entity";
import bcrypt from "bcrypt";
import dotenv from 'dotenv';
import { InvalidCredentialsError, UserNotFoundError } from "../../utils/errors";

dotenv.config();

// Number of salt rounds used for bcrypt password hashing.
// Defaults to 10 if not specified in environment variables.
const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;

// Type definition for authentication response containing user data and JWT token.
type AuthResponse = {
    user: UserResponseDto;
    token: string;
};


export class UserService {
    constructor(
        private userRepo: UserRepository,
        private userValidator: UserValidator
    ) { }

    /**
     * Registers a new user account.
     * Validates that the email is not already in use and that passwords match.
     * Hashes the password using bcrypt before storing it in the database.
     * Creates the user with USER role and generates a JWT token for immediate authentication.
     * @param registerDto - The registration data transfer object containing user details.
     * @returns An object containing the created user (as UserResponseDto) and a JWT token.
     * @throws AppError if email already exists or passwords don't match.
     */
    async register(registerDto: RegisterDto): Promise<AuthResponse> {
        await this.userValidator.validateEmailNotExists(registerDto.email);
        this.userValidator.validatePasswordsMatch(registerDto.password, registerDto.confirmPassword);

        const hashedPassword = await this.hashPassword(registerDto.password);
        const user = await this.createUser(registerDto, hashedPassword);
        const token = this.generateToken(user);

        return {
            user: UserResponseDto.fromEntity(user),
            token
        };
    }

    /**
     * Authenticates an existing user and logs them in.
     * Validates the email exists and verifies the password using bcrypt.
     * Updates the user's last login timestamp and generates a JWT token.
     * @param loginDto - The login data transfer object containing email and password.
     * @returns An object containing the authenticated user (as UserResponseDto) and a JWT token.
     * @throws AppError if email doesn't exist or password is incorrect.
     */
    async login(loginDto: LoginDto): Promise<AuthResponse> {
        const user = await this.findUserByEmail(loginDto.email);
        if(!user){
            throw new InvalidCredentialsError()
        }
        await this.userValidator.validatePassword(loginDto.password, user.password);

        const updatedUser = await this.userRepo.updateLastLogin(user);
        const token = this.generateToken(updatedUser);

        return {
            user: UserResponseDto.fromEntity(updatedUser),
            token
        };
    }

    /**
     * Retrieves the profile information for the authenticated user.
     * @param currentUser - The JWT payload containing the authenticated user's information.
     * @returns The user's profile data as a UserResponseDto.
     * @throws AppError if the user is not found in the database.
     */
    async getProfile(currentUser: JwtPayload): Promise<UserResponseDto> {
        
        const user = await this.userRepo.findById(currentUser.userId);
        if (!user) {
            throw new UserNotFoundError();
        }
        return UserResponseDto.fromEntity(user);
    }

    /**
     * Hashes a plain text password using bcrypt.
     * @param password - The plain text password to hash.
     * @returns The hashed password string.
     */
    private async hashPassword(password: string): Promise<string> {
        return await bcrypt.hash(password, SALT_ROUNDS);
    }

    /**
     * Creates a new user entity in the database.
     * Sets the user role to USER and initializes the lastLogin timestamp.
     * @param registerDto - The registration data transfer object.
     * @param hashedPassword - The hashed password to store.
     * @returns The created user entity.
     */
    private async createUser(registerDto: RegisterDto, hashedPassword: string): Promise<User> {
        return await this.userRepo.createUser({
            name: registerDto.name,
            email: registerDto.email,
            password: hashedPassword,
            role: UserRoleEnum.USER,
            lastLogin: new Date()
        });
    }

    /**
     * Finds a user by their email address.
     * @param email - The email address to search for.
     * @returns The user entity if found.
     * @throws AppError if the user is not found returns generic error message.
     */
    private async findUserByEmail(email: string): Promise<User | null> {
        const user = await this.userRepo.findByEmail(email);
        return user;
    }

    /**
     * Generates a JWT token for a user.
     * @param user - The user entity containing id, email, and role.
     * @returns The generated JWT token string.
     */
    private generateToken(user: User): string {
        return JwtUtil.generateToken({
            userId: user.id,
            email: user.email,
            role: user.role
        });
    }
}
