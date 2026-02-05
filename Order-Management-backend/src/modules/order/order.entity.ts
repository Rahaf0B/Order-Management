import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index } from "typeorm";
import { User } from "../user/user.entity";
import { OrderStatusEnum } from "./enums/order-status.enum";
import { IItem } from "./interfaces/order-item.interface";


@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => User, user => user.orders)
    user!: User;

    @Column({ type: "double", name: "total_amount" })
    totalAmount!: number;

    @Column({ type: "enum", enum: OrderStatusEnum, default: OrderStatusEnum.DRAFT })
    @Index()
    status!: OrderStatusEnum;

    @Column({ type: 'varchar', length: 255, name: "order_number", nullable: true })
    @Index()
    orderNumber!: string;

    @Column({ type: "text", nullable: true })
    description?: string | null;

    @Column({ type: "simple-json", nullable: true })
    items?: IItem[] | null;

    @Column({ type: 'date', name: "delivery_date", nullable: true })
    deliveryDate?: Date | null;

    @CreateDateColumn({ name: "created_at" })
    createdAt!: Date;

    @UpdateDateColumn({ name: "updated_at" })
    updatedAt!: Date;
}
