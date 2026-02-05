import { lazy } from 'react';
import Loadable from 'app/components/Loadable';

const NotFound = Loadable(lazy(() => import('../views/sessions/NotFound')));
const JwtLogin = Loadable(lazy(() => import('../views/sessions/JwtLogin')));

const sessionRoutes = [
  { path: '/session/signin', element: <JwtLogin /> },
  { path: '/session/404', element: <NotFound /> },
];

export default sessionRoutes;
