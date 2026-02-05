import { IsArray, IsDate, IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { OrderStatusEnum } from '../enums/order-status.enum';
import { IItem } from "../interfaces/order-item.interface";
import { Transform, Type } from 'class-transformer';

export class CreateOrderDto {
  @IsEnum(OrderStatusEnum, {
    message: `status must be one of: ${Object.values(OrderStatusEnum).join(", ")}`,
  })
  status!: OrderStatusEnum;

  @IsNumber()
  @Min(1, { message: "The total amount must be at least 1" })
  totalAmount!: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsOptional()
  @IsArray()
  items?: IItem[];

  @IsOptional()
  @Transform(({ value }) => value === "" ? undefined : value)
  @Type(() => Date)
  @IsDate()
  deliveryDate?: Date;
}