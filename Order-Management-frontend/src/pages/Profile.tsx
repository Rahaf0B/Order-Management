import { Calendar, Mail, Shield, User } from "lucide-react";
import { useState, useEffect } from "react";
import { OrdersStatistics } from "../components/OrdersStatistics";
import { useAuth } from "../contexts/AuthContext";
import { useOrder } from "../contexts/OrderContext";
import type { StatusOrdersCount } from "../interfaces/order.interface";
import { mapApiError } from "../utlis/errorMapper";
import type { User as userProfile } from "../interfaces/user.interface";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingSpinner } from "../components/LoadingSpinner";

export function Profile() {
  const { getProfile } = useAuth();
  const { getOrdersStatistics } = useOrder();

  const [user, setUser] = useState<userProfile>();
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [isLoadingStatistics, setIsLoadingStatistics] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [ordersError, setOrdersError] = useState<string | null>(null);
  const [totalOrders, setTotalOrders] = useState(0);
  const [statusCounts, setStatusCounts] = useState<StatusOrdersCount[]>([]);

  const fetchProfile = async () => {
    setProfileError(null);
    setIsLoadingProfile(true);
    try {
      const user = await getProfile();
      setUser(user);
    } catch (err) {
      const message = mapApiError(err);
      setProfileError(message);
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const fetchOrdersStatistics = async () => {
    setOrdersError(null);
    setIsLoadingStatistics(true);
    try {
      const ordersStatistics = await getOrdersStatistics();
      setTotalOrders(ordersStatistics.totalOrders);
      setStatusCounts(ordersStatistics.statusCounts);
    } catch (err) {
      const message = mapApiError(err);
      setOrdersError(message);
    } finally {
      setIsLoadingStatistics(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchOrdersStatistics();
  }, []);
  const profileInfo = [
    {
      label: 'Full Name',
      value: user?.name,
      icon: User,
    },
    {
      label: 'Email Address',
      value: user?.email,
      icon: Mail,
    },
    {
      label: 'Role',
      value: user?.role || "",
      icon: Shield,
    },
    {
      label: 'Member Since',
      value: user?.createdAt ? new Date(user?.createdAt).toLocaleDateString() : "",
      icon: Calendar,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Profile</h1>
          <p className="mt-2 text-sm text-gray-600">
            Manage your personal information and account settings
          </p>
        </div>

        {/* Profile Section */}
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          {profileError && <ErrorMessage message={profileError} />}


          <div className="px-4 py-5 sm:px-6 bg-gradient-to-r from-blue-500 to-blue-600">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <User className="h-10 w-10 text-blue-600" />
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-semibold text-white">
                  {user?.name || 'Loading...'}
                </h2>
                <p className="text-blue-100 break-all">{user?.email || ''}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200">
            {isLoadingProfile ? <LoadingSpinner message='Loading profile...' />
              : (
                <dl>
                  {profileInfo.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6`}
                      >
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                          <Icon className="h-5 w-5 mr-2 text-gray-400" />
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {item.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              )}
          </div>
        </div>

        {/* Orders Statistics Section */}
        <div className="mt-8">
          {
            ordersError ? <ErrorMessage message={ordersError} /> :
              isLoadingStatistics ?
                <LoadingSpinner message='Loading Statistics...' />
                : (
                  <OrdersStatistics statusCounts={statusCounts} totalOrders={totalOrders} />
                )}
        </div>
      </div>
    </div>
  );
}