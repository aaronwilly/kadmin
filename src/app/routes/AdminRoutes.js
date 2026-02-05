import Admin from "../views/admin/Admin";
import GlobalConfig from "../views/admin/GlobalConfig";
import { SupportRequest } from "../views/admin/SupportRequest";
import { ReferralView } from "../views/admin/ReferralView";
import Revenue from "../views/admin/Revenue";
import Credit from "../views/admin/Credit";
import ReferralCreate from "../views/admin/ReferralCreate";
import AuctionDollar from "../views/admin/AuctionDollar";
import TeamEmail from "../views/admin/TeamEmail";
import PurchaseTransaction from "../views/admin/PurchaseTransaction";
import WithdrawTransaction from "../views/admin/WithdrawTransaction";
import { authRoles } from "app/auth/authRoles";
import GiveFollowPage from "app/views/admin/GiveFollow";

const adminRoutes = [
  { path: "/admin/admins", element: <Admin />, auth: authRoles.super },
  { path: "/admin/config", element: <GlobalConfig />, auth: authRoles.super },
  { path: "/admin/requests", element: <SupportRequest />, auth: authRoles.normal },
  { path: "/admin/referrals", element: <ReferralView />, auth: authRoles.normal },
  { path: "/admin/revenue", element: <Revenue />, auth: authRoles.super },
  { path: "/admin/credit", element: <Credit />, auth: authRoles.super },
  { path: "/admin/create-referral", element: <ReferralCreate />, auth: authRoles.super },
  { path: "/admin/auction-dollar", element: <AuctionDollar />, auth: authRoles.super },
  { path: "/admin/give-follow", element: <GiveFollowPage />, auth: authRoles.super },
  { path: "/admin/team-emails", element: <TeamEmail />, auth: authRoles.normal },
  { path: "/admin/purchase", element: <PurchaseTransaction />, auth: authRoles.normal },
  { path: "/admin/withdraw", element: <WithdrawTransaction />, auth: authRoles.normal },
];

export default adminRoutes;
