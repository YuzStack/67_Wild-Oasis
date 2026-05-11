import { Navigate } from 'react-router';
import AppLayout from './AppLayout';
import Account from './pages/Account';
import Bookings from './pages/Bookings';
import Cabins from './pages/Cabins';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import PageNotFound from './pages/PageNotFound';
import Settings from './pages/Settings';
import NewUsers from './pages/Users';
import Booking from './pages/Booking';
import Checkin from './pages/Checkin';
import ProtectedRoute from './ui/ProtectedRoute';
import ErrorFallback from './ui/ErrorFallback';

const routes = [
  // Public Route
  {
    path: '/login',
    element: <Login />,
    errorElement: <ErrorFallback />,
  },

  // Protected Routes
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    errorElement: <ErrorFallback />,
    children: [
      { index: true, element: <Navigate to='/dashboard' replace /> },
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/bookings', element: <Bookings /> },
      { path: '/booking/:bookingId', element: <Booking /> },
      { path: '/checkin/:bookingId', element: <Checkin /> },
      { path: '/cabins', element: <Cabins /> },
      { path: '/users', element: <NewUsers /> },
      { path: '/settings', element: <Settings /> },
      { path: '/account', element: <Account /> },
    ],
  },

  // Error Page
  { path: '*', element: <PageNotFound /> },
];

export default routes;
