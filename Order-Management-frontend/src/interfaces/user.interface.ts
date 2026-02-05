export interface User {
    id: number;
    name: string;
    email: string;
    role?: string;
    lastLogin?:string;
    createdAt:string;
  }