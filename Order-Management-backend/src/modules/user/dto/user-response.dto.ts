import { User } from "../user.entity";


export class UserResponseDto {
  id!: number;
  name!: string;
  email!: string;
  role!: string;
  lastLogin?: string | null | undefined;
  createdAt!: string;


  static fromEntity(user: User): UserResponseDto {
    console.log(user)
    const dto = new UserResponseDto();
    dto.id = user.id;
    dto.name = user.name;
    dto.email = user.email;
    dto.role = user.role;
    dto.lastLogin = user.lastLogin
      ? new Date(user.lastLogin).toISOString().split("T")[0]
      : null;
    dto.createdAt = user.createdAt.toISOString();

    return dto;
  }
}
