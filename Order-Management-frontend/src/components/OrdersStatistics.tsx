import type { OrderStatisticsResponse } from '../interfaces/order.interface';
import { OrderStatusEnum } from '../enums/orderStatus.enum';


const statusConfig: Record<OrderStatusEnum, { titleTextColor: string; textColor: string; background: string }> = {
  [OrderStatusEnum.COMPLETED]: {
    titleTextColor: "text-green-600",
    textColor: "text-green-900",
    background: "bg-green-50"
  },
  [OrderStatusEnum.PENDING]: {
    titleTextColor: "text-yellow-600",
    textColor: "text-yellow-900",
    background: "bg-yellow-50"
  },
  [OrderStatusEnum.SENT]: {
    titleTextColor: "text-orange-600",
    textColor: "text-orange-900",
    background: "bg-orange-50"
  },
  [OrderStatusEnum.DRAFT]: {
    titleTextColor: "text-gray-600",
    textColor: "text-gray-900",
    background: "bg-gray-50"
  },
  [OrderStatusEnum.CANCELLED]: {
    titleTextColor: "text-red-600",
    textColor: "text-red-900",
    background: "bg-red-50"
  }
};


export function OrdersStatistics({ totalOrders, statusCounts }: OrderStatisticsResponse) {
  return (
    <div className="mt-8 bg-white shadow sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">
          Account Statistics
        </h3>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Orders */}
          <div className="bg-blue-50 overflow-hidden rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-blue-600 truncate">
                Total Orders
              </dt>
              <dd className="mt-1 text-3xl font-semibold text-blue-900">
                {totalOrders}
              </dd>
            </div>
          </div>

          {/* Dynamic Status Cards */}
          {statusCounts.map((item) => {
            const config = statusConfig[item.status as OrderStatusEnum];
            
            // Fallback if status not in config
            if (!config) {
              return (
                <div key={item.status} className="bg-gray-50 overflow-hidden rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <dt className="text-sm font-medium text-gray-600 truncate">
                      {item.status}
                    </dt>
                    <dd className="mt-1 text-3xl font-semibold text-gray-900">
                      {item.count}
                    </dd>
                  </div>
                </div>
              );
            }

            return (
              <div key={item.status} className={`${config.background} overflow-hidden rounded-lg`}>
                <div className="px-4 py-5 sm:p-6">
                  <dt className={`text-sm font-medium ${config.titleTextColor} truncate`}>
                    {item.status}
                  </dt>
                  <dd className={`mt-1 text-3xl font-semibold ${config.textColor}`}>
                    {item.count}
                  </dd>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}