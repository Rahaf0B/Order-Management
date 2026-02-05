import type { User } from "../../interfaces/user.interface";

export interface AuthContextType {
    user: User | null;
    getProfile: () => Promise<User>;
    login: (email: string, password: string) => Promise<User>;
    register: (name: string, email: string, password: string, confirmPassword:string) => Promise<User>;
    logout: () => void;
    isLoading: boolean;
  }
  