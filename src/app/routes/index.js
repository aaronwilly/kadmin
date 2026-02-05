import { Navigate } from 'react-router-dom';
import AuthGuard from 'app/auth/AuthGuard';
import dashboardRoutes from 'app/routes/DashboardRoutes';
import adminRoutes from './AdminRoutes';
import contentRoutes from 'app/routes/ContentRoutes';
import uploadRoutes from 'app/routes/UploadRoutes';
import sessionRoutes from 'app/routes/SessionRoutes';
import blockchainRoutes from 'app/routes/BlockchainRoutes';
import NotFound from 'app/views/sessions/NotFound';
import MatxLayout from 'app/components/MatxLayout/MatxLayout';

const routes = [
  {
    element: (
      <AuthGuard>
        <MatxLayout />
      </AuthGuard>
    ),
    children: [...dashboardRoutes, ...adminRoutes, ...contentRoutes, ...uploadRoutes, ...blockchainRoutes],
  },
  ...sessionRoutes,
  { path: '/', element: <Navigate to='dashboard' /> },
  { path: '*', element: <NotFound /> },
];

export default routes;
