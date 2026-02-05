import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AuthProvider } from './contexts/AuthContext';
import { OrderProvider } from './contexts/OrderContext';

export default function App() {
  return (
    <AuthProvider>
    <OrderProvider>
      <RouterProvider router={router} />
    </OrderProvider>
    </AuthProvider>
  );
}
