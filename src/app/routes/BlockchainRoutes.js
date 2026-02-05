import { lazy } from 'react';
import Loadable from 'app/components/Loadable';
import { authRoles } from '../auth/authRoles';

const AppBlockchainExchangeRate = Loadable(lazy(() => import('../views/blockchain/ExchangeRate')));


const blockchainRoutes = [
  { path: "/blockchain/exchange-rate", element: <AppBlockchainExchangeRate />, auth: authRoles.super },
];

export default blockchainRoutes;
