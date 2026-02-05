import type { Order, OrderStatisticsResponse } from "../../interfaces/order.interface";
import type { Pagination } from "../../interfaces/pagination.interface";

export interface OrderContextType {
  orders: Order[] | null;
  order: Order | null;
  getOrders: (params: GetOrdersParams) => Promise<Pagination<Order>>; 
  getOrdersStatistics: () => Promise<OrderStatisticsResponse>;
  createOrder: (body: CreateOrderBody) => Promise<Order>;
  }
  
  export interface GetOrdersParams {
    currentPage?: number;
    limit?: number;
    filters?:string[];
  }
  
  export interface CreateOrderBody {
    status: string;
    totalAmount: number;
    description: string;
    items: { name: string; quantity: number }[];
    deliveryDate: string | null;
  }