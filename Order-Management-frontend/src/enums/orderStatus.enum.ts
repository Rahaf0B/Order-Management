export const OrderStatusEnum = {
    DRAFT: "Draft",
    SENT: "Sent",
    PENDING: "Pending",
    COMPLETED: "Completed",
    CANCELLED: "Cancelled"
} as const;

export type OrderStatusEnum = typeof OrderStatusEnum[keyof typeof OrderStatusEnum];