import { useState, useEffect } from 'react';
import { OrderList } from '../components/OrderList';
import { CreateOrderModal } from '../components/CreateOrderModal';
import { Plus, Filter } from 'lucide-react';
import { useOrder } from '../contexts/OrderContext';
import type { Order, OrderItem } from '../interfaces/order.interface';
import { useApiError } from '../hooks/useApiError';
import { ErrorMessage } from '../components/ErrorMessage';
import { LoadingSpinner } from '../components/LoadingSpinner';




export function Orders() {
  const { getOrders } = useOrder();
  const { createOrder } = useOrder();

  const [orders, setOrders] = useState<Order[]>([]);
  const [order, setOrder] = useState<Order>();
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const { error, handleError, clearError } = useApiError();

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);


  const fetchOrders = async () => {

    clearError();

    setIsLoading(true);
    try {
      const filters: string[] = [];
      if (statusFilter && statusFilter !== 'all') {
        filters.push(`status:${statusFilter}`);
      }

      const response = await getOrders({
        currentPage: currentPage,
        limit: 10,
        filters: filters.length > 0 ? filters : undefined,
      });
      setOrders(response.orders);
      setTotalPages(response.totalPages);
    } catch (err) {
      handleError(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [currentPage, statusFilter, order]);

  const handleCreateOrder = async (newOrder: {
    description: string;
    totalAmount: number;
    status: string;
    items: OrderItem[];
    deliveryDate: string | null;
  }) => {


    const response = await createOrder(newOrder)
    setOrder(response);
    setCurrentPage(1);
    setIsCreateModalOpen(false);
  };

  const statuses = ['all', 'draft', 'pending', 'sent', 'completed', 'cancelled'];

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Orders</h1>
            <p className="mt-2 text-sm text-gray-600">
              Manage and track your orders
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Order
            </button>
          </div>
        </div>

        <div className="mb-6 bg-white shadow sm:rounded-lg p-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <label className="text-sm font-medium text-gray-700">
                Filter by Status:
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${statusFilter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && <ErrorMessage message={error} />}

        {isLoading ?
          <LoadingSpinner message='Loading orders...' />
          : (
            <OrderList orders={orders} />
          )}

        {!isLoading && orders.length > 0 && (
          <div className="mt-6 flex justify-center">
            <nav className="inline-flex rounded-md shadow-sm -space-x-px">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${currentPage === page
                      ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                      : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      } ${page === 1 ? 'rounded-l-md' : ''} ${page === totalPages ? 'rounded-r-md' : ''
                      }`}
                  >
                    {page}
                  </button>
                )
              )}
            </nav>
          </div>
        )}

        <CreateOrderModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreateOrder}
        />
      </div>
    </div>
  );
}