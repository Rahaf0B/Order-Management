import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm"
import { UserRoleEnum } from "./enums/user.role.enum"
import { Order } from "../order/order.entity"

@Entity({ name: "user", synchronize: true })
export class User {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({
        nullable: false,
        type: 'varchar',
    })
    name!: string

    @Column({
        type: 'varchar',
        nullable: false,
        unique: true,
    })
    email!: string

    @Column({
        type: 'varchar',
        nullable: false,
    })
    password!: string

    @Column({
        type: 'enum',
        nullable: false,
        enum: UserRoleEnum,
    })
    role!: UserRoleEnum

    @OneToMany(() => Order, order => order.user)
    orders!: Order[];

    @Column({
        type: 'boolean',
        default: false,
        nullable: true,
        name: "is_active"
    })
    isActive!: boolean

    @Column({ type: 'datetime', name: 'last_login' })
    lastLogin!: Date

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date

    @UpdateDateColumn({ name: "updated_at" })
    updatedAt!: Date


}
