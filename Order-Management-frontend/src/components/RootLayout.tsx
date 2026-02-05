import { Outlet, useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useEffect } from 'react';
import { Navigation } from './Navigation';

// Main layout wrapper that handles authentication-based routing and navigation
export function RootLayout() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const publicRoutes = ['/login', '/register'];
  const isPublicRoute = publicRoutes.includes(location.pathname);

  useEffect(() => {
    if (!isLoading) {
      if (!user && !isPublicRoute) {
        navigate('/login', { replace: true });
      } else if (user && isPublicRoute) {
        navigate('/orders', { replace: true });
      }
    }
  }, [user, isLoading, location.pathname, navigate, isPublicRoute]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {user && !isPublicRoute && <Navigation />}
      <Outlet />
    </div>
  );
}
