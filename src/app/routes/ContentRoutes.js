import { lazy } from 'react';
import Loadable from 'app/components/Loadable';
import { authRoles } from '../auth/authRoles';

// const AppGuide = Loadable(lazy(() => import('../views/contents/guide')));
const AppVideos = Loadable(lazy(() => import('../views/contents/videos')));
const AppStreams = Loadable(lazy(() => import('../views/contents/streams')));
const AppImages = Loadable(lazy(() => import('../views/contents/images')));
const AppRooms = Loadable(lazy(() => import('../views/contents/rooms')));
const AppKlikPasses = Loadable(lazy(() => import('../views/contents/keys')));
const AppForm = Loadable(lazy(() => import('../views/contents/forms/AppForm')));
const AppDialog = Loadable(lazy(() => import('../views/contents/dialog/AppDialog')));
const NotificationTemplate = Loadable(lazy(() => import('../views/contents/NotificationTemplate')));
const Report = Loadable(lazy(() => import('../views/contents/Report')));
const AppSales = Loadable(lazy(() => import('../views/contents/sales')));
const AppUsers = Loadable(lazy(() => import('../views/contents/users')));
const AppUser = Loadable(lazy(() => import('../views/contents/user-detail')));


const contentRoutes = [
  // { path: '/contents/guide', element: <AppGuide />, auth: authRoles.normal },
  { path: '/contents/videos', element: <AppVideos />, auth: authRoles.normal },
  { path: '/contents/streams', element: <AppStreams />, auth: authRoles.normal },
  { path: "/contents/users", element: <AppUsers />, auth: authRoles.normal },
  { path: "/contents/users/:id", element: <AppUser />, auth: authRoles.normal },

  { path: '/contents/images', element: <AppImages />, auth: authRoles.normal },
  { path: '/contents/rooms', element: <AppRooms />, auth: authRoles.normal },
  { path: '/contents/sales', element: <AppSales />, auth: authRoles.normal },
  { path: '/contents/keys', element: <AppKlikPasses />, auth: authRoles.normal },
  { path: '/contents/form', element: <AppForm />, auth: authRoles.normal },
  { path: '/contents/dialog', element: <AppDialog />, auth: authRoles.normal },
  { path: '/contents/notification-templates', element: <NotificationTemplate />, auth: authRoles.super },
  { path: '/contents/reports', element: <Report />, auth: authRoles.normal },
];

export default contentRoutes;
