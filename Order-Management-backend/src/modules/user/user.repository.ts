import { dataSource } from "../../config/database";
import { User } from "./user.entity";


export class UserRepository {
    private repo = dataSource.getRepository(User);

    /**
     * Finds a user by their email address.
     * @param email - The email address to search for.
     * @returns The user entity if found, null otherwise.
     */
    async findByEmail(email: string): Promise<User | null> {
        return await this.repo.findOneBy({ email });
    }

    /**
     * Creates and saves a new user to the database.
     * @param userData - Partial user data to create the user with.
     * @returns The created and saved user entity.
     */
    async createUser(userData: Partial<User>): Promise<User> {
        const user = this.repo.create(userData);
        return await this.repo.save(user);
    }

    /**
     * Finds a user by their ID.
     * @param id - The user ID to search for.
     * @returns The user entity if found, null otherwise.
     */
    async findById(id: number): Promise<User | null> {
        return await this.repo.findOneBy({ id });
    }

    /**
     * Updates the last login timestamp for a user.
     * Sets the lastLogin field to the current date and time.
     * @param user - The user entity to update.
     * @returns The updated user entity.
     */
    async updateLastLogin(user: User) {
        user.lastLogin = new Date();
        return await this.repo.save(user);

    }
}
