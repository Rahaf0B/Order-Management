import React, { createContext, useContext, useState } from 'react';
import { api } from '../api/axios';
import type { CreateOrderBody, GetOrdersParams, OrderContextType } from './interfaces/orderContext.interface';
import type { Order, OrderStatisticsResponse } from '../interfaces/order.interface';
import type { Pagination } from '../interfaces/pagination.interface';

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const API_ROUTE = '/orders';

/**
 * Order Context
 * 
 * Provides Order state and methods (getOrders, createOrder, getOrdersStatistics)
 */
export function OrderProvider({ children }: { children: React.ReactNode }) {
  // State to store the list of orders
  const [orders, setOrders] = useState<Order[] | null>(null);
  
  // State to store a single order (used after creating an order)
  const [order, setOrder] = useState<Order | null>(null);

  /**
   * Helper function to build URL query parameters from GetOrdersParams
   * Constructs query string with page, limit, and filters
   */
  const buildQueryParams = (params: GetOrdersParams) => {
    // Initialize URLSearchParams with page and limit
    const query = new URLSearchParams({
      page: String(params.currentPage ?? 1),
      limit: String(params.limit ?? 10),
    });
    
    // Append each filter to the query string
    params.filters?.forEach(filter => query.append('filters', filter));
    
    return query.toString();
  };

  /**
   * Fetches orders from the API with pagination and filtering support
   * Updates local state with fetched orders
   * @param params - Pagination and filter parameters
   * @returns Pagination object containing orders and metadata
   */
  const getOrders = async (params: GetOrdersParams): Promise<Pagination<Order>> => {
    try {
      // Build query string from params
      const query = buildQueryParams(params);
      
      // Make GET request to fetch orders
      const { data } = await api.get(`${API_ROUTE}?${query}`);

      // Update orders state with fetched data
      setOrders(data.data);
      
      return {
        orders: data.data,
        totalItems: data.total,
        totalPages: data.totalPages,
        currentPage: data.currentPage,
        pageSize: data.limit,
      };
    } catch (error) {
      throw error;
    }
  };

  /**
   * Fetches order statistics from the API
   * Returns status counts and total order count
   * @returns OrderStatisticsResponse containing statusCounts and totalOrders
   */
  const getOrdersStatistics = async (): Promise<OrderStatisticsResponse> => {
    try {
      // Make GET request to statistics endpoint
      const { data } = await api.get(`${API_ROUTE}/order-statistics`);
      
      return {
        statusCounts: data.statusCounts,
        totalOrders: data.totalOrders,
      };
    } catch (error) {
      throw error;
    }
  };

  /**
   * Creates a new order via POST request
   * Updates single order state and refreshes the orders list
   * @param body - Order creation data
   * @returns The newly created Order object
   */
  const createOrder = async (body: CreateOrderBody): Promise<Order> => {
    try {
      // Make POST request to create order
      const { data } = await api.post(`${API_ROUTE}/create`, body);
      
      // Extract new order from response
      const newOrder = data.data;
      
      // Update single order state
      setOrder(newOrder);

      // Refresh orders list to include the newly created order
      // Fetches first page to show most recent orders
      await getOrders({ currentPage: 1 });

      return newOrder;
    } catch (error) {
      throw error;
    }
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        order,
        getOrders,
        getOrdersStatistics,
        createOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

/**
 * Custom hook to access Order context
 * @throws Error if used outside of OrderProvider
 * @returns OrderContextType with orders state and methods
 */
export function useOrder(): OrderContextType {
  // Access the context
  const context = useContext(OrderContext);
  
  // Throw error if hook is used outside of provider
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  
  // Return context value
  return context;
}