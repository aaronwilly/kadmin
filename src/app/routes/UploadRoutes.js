import { lazy } from 'react';
import Loadable from 'app/components/Loadable';
import { authRoles } from 'app/auth/authRoles';
import InfoEmailScreen from 'app/views/contents/email/info';
import NewsEmailScreen from 'app/views/contents/email/news';

const Blogs = Loadable(lazy(() => import('../views/upload/blogs')));
const BlogSubscribers = Loadable(lazy(() => import('../views/upload/blogSubscribers')));
const Blog = Loadable(lazy(() => import('../views/upload/blog')));
const KlikPasses = Loadable(lazy(() => import('../views/upload/keys')));
const Videos = Loadable(lazy(() => import('../views/upload/videos')));

const UploadRoutes = [
  { path: '/upload/keys', element: <KlikPasses />, auth: authRoles.normal },
  { path: '/upload/Videos', element: <Videos />, auth: authRoles.normal },
  { path: '/upload/blogs', element: <Blogs />, auth: authRoles.normal },
  { path: '/upload/blogs-subscribers', element: <BlogSubscribers />, auth: authRoles.normal },
  { path: '/upload/blogs/:id', element: <Blog />, auth: authRoles.normal },
  { path: '/emailing/info', element: <InfoEmailScreen />, auth: authRoles.normal },
  { path: '/emailing/news', element: <NewsEmailScreen />, auth: authRoles.normal },
];

export default UploadRoutes;
