import { UserResponseDto } from "../../user/dto/user-response.dto";
import { OrderStatusEnum } from "../enums/order-status.enum";
import { IItem } from "../interfaces/order-item.interface";
import { Order } from "../order.entity";

export class OrderResponseDto {
  id!: number;
  user!:  UserResponseDto ;
  totalAmount!: number;
  status!: OrderStatusEnum;
  description?: string | null;
  items?: IItem[] | null;
  deliveryDate?: string | null | undefined;
  createdAt!: string;
  updatedAt!: string;

  static fromEntity(order: Order): OrderResponseDto {
    const dto = new OrderResponseDto();
    dto.id = order.id;
    dto.user = UserResponseDto.fromEntity(order.user);
    dto.totalAmount = Number(order.totalAmount);
    dto.status = order.status;
    dto.description = order.description ?? null;
    dto.items = order.items ?? null;
    dto.deliveryDate = order.deliveryDate
    ? new Date(order.deliveryDate).toISOString().split("T")[0]
    : null;
      dto.createdAt = order.createdAt.toISOString();
    dto.updatedAt = order.updatedAt.toISOString();
    return dto;
  }
}
