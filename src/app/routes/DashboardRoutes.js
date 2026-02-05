import { lazy } from 'react';
import Loadable from 'app/components/Loadable';
import { authRoles } from '../auth/authRoles';

const HomePage = Loadable(lazy(() => import('../views/home/page')));

const dashboardRoutes = [
  { path: '/dashboard', element: <HomePage />, auth: authRoles.normal },
];

export default dashboardRoutes;
