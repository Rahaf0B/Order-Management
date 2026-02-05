import type { OrderStatusEnum } from "../enums/orderStatus.enum";
import type { User } from "./user.interface";

export interface OrderItem {
  name: string;
  quantity: number;
}


export interface Order {
  id: number;
  user: User;
  totalAmount: number;
  status: string;
  description: string;
  items: OrderItem[];
  deliveryDate: string; 
  createdAt: string;    
  updatedAt: string;  
}


export interface OrdersResponse {
  data: Order[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

export interface OrderStatisticsResponse {
  totalOrders: number;
  statusCounts: StatusOrdersCount[];
}

export interface StatusOrdersCount {
  status: OrderStatusEnum;
  count: number;
}