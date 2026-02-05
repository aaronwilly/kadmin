import { authRoles } from './auth/authRoles';

export const navigations = [
  { name: 'Dashboard', path: '/dashboard', icon: 'dashboard', access: authRoles.normal },
  {
    name: 'Management',
    icon: 'security',
    children: [
      { name: 'All Referrals', path: '/admin/referrals', iconText: 'F', access: authRoles.normal },
      { name: 'Create Referral', path: '/admin/create-referral', iconText: 'F', access: authRoles.normal },
      { name: 'Transfer Coins', path: '/admin/revenue', iconText: 'R', access: authRoles.super },
      { name: 'Transfer Credits', path: '/admin/credit', iconText: 'C', access: authRoles.super },
      { name: 'Transfer Auction Dollars', path: '/admin/auction-dollar', iconText: 'A', access: authRoles.super },
      { name: 'Give Follows', path: '/admin/give-follow', iconText: 'A', access: authRoles.super },
    ],
  },
  {
    name: 'Contents',
    icon: 'apps',
    children: [
      { name: 'All Admins', path: '/admin/admins', iconText: 'A', access: authRoles.super },
      { name: 'All Users', path: '/contents/users', iconText: 'U', access: authRoles.super },
      // { name: 'Guide', path: '/contents/guide', iconText: 'G', access: authRoles.normal },
      { name: 'All Videos', path: '/contents/videos', iconText: 'V', access: authRoles.normal },
      // { name: 'All Streams', path: '/contents/streams', iconText: 'V', access: authRoles.normal },
      { name: 'All Images', path: '/contents/images', iconText: 'M', access: authRoles.normal },
      { name: 'All Rooms', path: '/contents/rooms', iconText: 'M', access: authRoles.normal },
      { name: 'All Keys', path: '/contents/keys', iconText: 'K', access: authRoles.normal },
      { name: 'All Sales', path: '/contents/sales', iconText: 'M', access: authRoles.normal },
      { name: 'Team Emails', path: '/admin/team-emails', iconText: 'T', access: authRoles.normal },
      { name: 'Reports', path: '/contents/reports', iconText: 'R', access: authRoles.normal },
      { name: 'Support Requests', path: '/admin/requests', iconText: 'S', access: authRoles.normal },
      { name: 'Purchase Transactions', path: '/admin/purchase', iconText: 'P', access: authRoles.normal },
      { name: 'Withdraw Transactions', path: '/admin/withdraw', iconText: 'W', access: authRoles.normal },

 ],
  },
  {
    name: 'App Config',
    icon: 'apps',
    children: [
      { name: 'Config', path: '/admin/config', iconText: 'G', access: authRoles.super },
      { name: 'Notification Templates', path: '/contents/notification-templates', iconText: 'N', access: authRoles.super },
    ]
  },
  {
    name: 'Admin Posts',
    icon: 'upload',
    children: [
      { name: 'Blogs', path: '/upload/blogs', iconText: 'B', access: authRoles.normal },
      { name: 'Blog Subscribers', path: '/upload/blogs-subscribers', iconText: 'B', access: authRoles.normal },
      { name: 'Bulk Upload Keys', path: '/upload/keys', iconText: 'K', access: authRoles.normal },
      { name: 'Bulk Upload Videos', path: '/upload/videos', iconText: 'V', access: authRoles.normal },
    ],
  },
  {
    name: 'Send Email',
    icon: 'email',
    children: [
      { name: 'Email Information', path: '/emailing/info', iconText: 'B', access: authRoles.normal },
      { name: 'Send Email', path: '/emailing/news', iconText: 'K', access: authRoles.normal },
    ],
  },
  {
    name: 'Blockchain',
    icon: 'home',
    children: [
      { name: 'Exchange Rate', path: '/blockchain/exchange-rate', iconText: 'C', access: authRoles.normal },
    ],
  },
];
