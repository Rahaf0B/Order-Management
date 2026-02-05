import { SearchFilterDto } from "../../dtos/filters/search-filter.dto";
import { JwtPayload } from "../../interfaces/jwt.interface";
import { PaginatedResult, paginateWithSearch } from "../../utils/pagination.util";
import { CreateOrderDto } from "./dto/create-order.dto";
import { OrderResponseDto } from "./dto/order-response.dto";
import { Order } from "./order.entity";
import { OrderRepository } from "./order.repository";


export class OrderService {
    constructor(private orderRepo: OrderRepository) { }

    /**
     * Creates a new order for the authenticated user.
     * Maps the DTO data to an order entity and saves it to the database.
     * @param user - The authenticated user's JWT payload.
     * @param dto - The order data transfer object containing order details.
     * @returns The created order as an OrderResponseDto.
     */
    async createOrder(user: JwtPayload, dto: CreateOrderDto): Promise<OrderResponseDto> {
        const order = await this.orderRepo.createOrder({
            status: dto.status,
            totalAmount: dto.totalAmount,
            description: dto.description ?? null,
            deliveryDate: dto.deliveryDate ?? null,
            items: dto.items ?? null,
            user: { id: user.userId } as any,
        })
        const createdOrder = await this.orderRepo.getById(order.id)
        return OrderResponseDto.fromEntity(createdOrder);
    }

    /**
     * Retrieves orders for the authenticated user with pagination, search, and filtering support.
     * Supports searching by status, orderNumber, and notes fields.
     * Supports filtering by status field.
     * @param user - The authenticated user's JWT payload.
     * @param searchFilterDto - DTO containing pagination, search, and filter parameters.
     * @returns A paginated response containing the user's orders.
     */
    async getUserOrders(user: JwtPayload, searchFilterDto: SearchFilterDto): Promise<PaginatedResult<Order>> {
        const queryBuilder = await this.orderRepo.getOrdersForUserQB(user.userId);
        return await paginateWithSearch(queryBuilder, searchFilterDto, {
            searchFields: ['status', 'orderNumber', 'notes'],
            filterableFields: ['status'],
            entityAlias: 'order',
        });



    }

    /**
     * Retrieves order statistics for the authenticated user.
     * Returns the total number of orders and counts grouped by order status.
     * @param user - The authenticated user's JWT payload.
     * @returns An object containing totalOrders count and statusCounts array.
     */
    async getUserOrdersStatistics(user: JwtPayload): Promise<{
        totalOrders: number;
        statusCounts: {
            status: any;
            count: number;
        }[];
    }> {
        const totalOrders = await this.orderRepo.getCount(user.userId);
        const result = await this.orderRepo.getOrderCountByStatus(user.userId);
        const statusCounts = result.map(row => ({
            status: row.status,
            count: parseInt(row.count, 10)
        }));
        return {
            totalOrders,
            statusCounts,
        }
    }
}