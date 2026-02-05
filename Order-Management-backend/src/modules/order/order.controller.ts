import { Response, NextFunction } from 'express';
import { AuthRequest } from "../../interfaces/jwt.interface";
import { OrderService } from "./order.service";
import { CreateOrderDto } from "./dto/create-order.dto";
import { SearchFilterDto } from '../../dtos/filters/search-filter.dto';


export class OrderController {
    private orderService: OrderService;

    constructor(orderService: OrderService) {
        this.orderService = orderService;
    }

    /**
     * Retrieves all orders for the authenticated user with pagination and filtering support.
     * Reads pagination parameters from query string (page, pageSize).
     * Reads filter and search parameters from query string.
     */
    getAll = async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const orders = await this.orderService.getUserOrders(req.user!, req.query as SearchFilterDto);
            res.json(orders);
        } catch (error) {
            next(error);
        }
    };

    /**
     * Retrieves order statistics for the authenticated user.
     * Returns aggregated data such as total orders, total amount, etc.
     */
    getStatistics = async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const result = await this.orderService.getUserOrdersStatistics(req.user!);
            res.json(result);
        } catch (error) {
            next(error);
        }
    };

    /**
     * Creates a new order for the authenticated user.
     * Validates the order data from the request body and creates the order.
     */
    createOrder = async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const order = await this.orderService.createOrder(req.user!, req.body as CreateOrderDto);
            res.json({ success: true, data: order });
        } catch (error) {
            next(error);
        }
    };

}