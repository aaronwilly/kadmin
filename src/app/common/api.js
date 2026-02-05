import axios from "axios.js";
import { HandleAPICatch } from "./function";

export const Login = async (body) => {
  try {
    const { data } = await axios.post(`/admin/login`, body);
    return data;
  } catch (e) {
    HandleAPICatch("Login", JSON.stringify(e));
    return null;
  }
};

export const VerifyCode = async (body) => {
  try {
    const { data } = await axios.post(`/admin/verify-code`, body);
    return data;
  } catch (e) {
    HandleAPICatch("VerifyCode", JSON.stringify(e));
    return null;
  }
};

export const SendCode = async (body) => {
  try {
    const { data } = await axios.post(`/admin/send-code`, body);
    return data;
  } catch (e) {
    HandleAPICatch("SendCode", JSON.stringify(e));
    return null;
  }
};

export const CreateReferral = async (body) => {
  try {
    const { data } = await axios.post(`/admin/create-referral`, body);
    return data;
  } catch (e) {
    HandleAPICatch("CreateReferral", JSON.stringify(e));
    return null;
  }
};

export const GetProfile = async () => {
  try {
    const { data } = await axios.get(`/admin/auth/profile`);
    return data;
  } catch (e) {
    HandleAPICatch("GetProfile", JSON.stringify(e));
    return null;
  }
};

export const GetCounts = async () => {
  try {
    const { data } = await axios.get(`/admin/dashboard/count`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetCounts", JSON.stringify(e));
    return null;
  }
};

export const GetTopSellingNFTs = async (params) => {
  try {
    const { data } = await axios.get(`/admin/dashboard/nft`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetTopSellingNFTs", JSON.stringify(e));
    return null;
  }
};

export const GetKeysTransfer = async (params) => {
  try {
    const { data } = await axios.get(`/admin/keysTransfer/get`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetKeysTransfer", JSON.stringify(e));
    return null;
  }
};


export const GetAdmins = async (params) => {
  try {
    const { data } = await axios.get(`/admin/admin/get`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetAdmins", JSON.stringify(e));
    return null;
  }
};

export const CreateAdmin = async (body) => {
  try {
    const { data } = await axios.post(`/admin/create`, body);
    return data;
  } catch (e) {
    HandleAPICatch("CreateAdmin", JSON.stringify(e));
    return null;
  }
};

export const DeleteAdmin = async (body) => {
  try {
    const { data } = await axios.post(`/admin/delete`, body);
    return data;
  } catch (e) {
    HandleAPICatch("DeleteAdmin", JSON.stringify(e));
    return null;
  }
};

export const GetUsers = async () => {
  try {
    const { data } = await axios.get(`/admin/user/get`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetUsers", JSON.stringify(e));
    return null;
  }
};

export const ApiGetFollowStatus = async (params) => {
  try {
    const { data } = await axios.get(`/allLike/follow-one`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("ApiGetFollowStatus", JSON.stringify(e));
    return null;
  }
};

export const ApiGetFollowerStatus = async (params) => {
  try {
    const { data } = await axios.get(`/allLike/follower-one`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("ApiGetFollowerStatus", JSON.stringify(e));
    return null;
  }
};

export const UpdateBalance = async (body) => {
  try {
    const { data } = await axios.post(`/admin/user/update-balance`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateBalance", JSON.stringify(e));
    return null;
  }
};

export const UpdateCredit = async (body) => {
  try {
    const { data } = await axios.post(`/admin/user/update-credit`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateCredit", JSON.stringify(e));
    return null;
  }
};

export const UpdateAuctionDollar = async (body) => {
  try {
    const { data } = await axios.post(`/admin/user/update-auctionDollar`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateAuctionDollar", JSON.stringify(e));
    return null;
  }
};

export const GiveFollowerManual = async (body) => {
  try {
    const { data } = await axios.post(`/admin/allLike/give-follower`, body);
    return data;
  } catch (e) {
    HandleAPICatch("GiveFollowerManual", JSON.stringify(e));
    return null;
  }
};

export const GiveFollowingManual = async (body) => {
  try {
    const { data } = await axios.post(`/admin/allLike/give-following`, body);
    return data;
  } catch (e) {
    HandleAPICatch("GiveFollowingManual", JSON.stringify(e));
    return null;
  }
};


export const DeleteUser = async (body) => {
  try {
    const { data } = await axios.post(`/admin/user/delete`, body);
    return data;
  } catch (e) {
    HandleAPICatch("DeleteUser", JSON.stringify(e));
    return null;
  }
};

export const DeleteVideo = async (body) => {
  try {
    const { data } = await axios.post(`/admin/video/delete`, body);
    return data;
  } catch (e) {
    HandleAPICatch("DeleteVideo", JSON.stringify(e));
    return null;
  }
};

export const DeleteHistoryKey = async (body) => {
  try {
    const { data } = await axios.post(`/admin/keysTransfer/delete`, body);
    return data;
  } catch (e) {
    HandleAPICatch("DeleteHistoryKey", JSON.stringify(e));
    return null;
  }
};


export const UpdateVideo = async (body) => {
  try {
    const { data } = await axios.post(`/admin/video/update`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateVideo", JSON.stringify(e));
    return null;
  }
};

export const DeleteImage = async (body) => {
  try {
    const { data } = await axios.post(`/admin/image/delete`, body);
    return data;
  } catch (e) {
    HandleAPICatch("DeleteImage", JSON.stringify(e));
    return null;
  }
};

export const UpdateImage = async (body) => {
  try {
    const { data } = await axios.post(`/admin/image/update`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateImage", JSON.stringify(e));
    return null;
  }
};

export const UpdateRoom = async (body) => {
  try {
    const { data } = await axios.post(`/admin/room/update`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateRoom", JSON.stringify(e));
    return null;
  }
};

export const UpdateKeys = async (body) => {
  try {
    const { data } = await axios.post(`/admin/lazyMint/update-keys`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateKeys", JSON.stringify(e));
    return null;
  }
};


export const DeleteKeysByTokenId = async (body) => {
  try {
    const { data } = await axios.post(`/admin/lazyMint/delete-keys`, body);
    return data;
  } catch (e) {
    HandleAPICatch("DeleteKeysByTokenId", JSON.stringify(e));
    return null;
  }
};

export const GetBlogs = async (params) => {
  try {
    const { data } = await axios.get(`/admin/blog/get`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetBlogs", JSON.stringify(e));
    return null;
  }
};

export const GetBlog = async (params) => {
  try {
    const { data } = await axios.get(`/admin/blog/get-one`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetBlog", JSON.stringify(e));
    return null;
  }
};

export const GetBlogSubscribers = async (params) => {
  try {
    const { data } = await axios.get(`/blog/subscribers`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetBlogSubscribers", JSON.stringify(e));
    return null;
  }
};

export const GetReports = async () => {
  try {
    const { data } = await axios.get(`/admin/report/get`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetReports", JSON.stringify(e));
    return null;
  }
};

export const GetSupportRequests = async (page, pageSize) => {
  try {
    const { data } = await axios.get(
      `/admin/requests/?page=${page}&pageSize=${pageSize}`
    );
    return data;
  } catch (e) {
    HandleAPICatch("GetSupportRequests", JSON.stringify(e));
    return null;
  }
};

export const UpdateReport = async (body) => {
  try {
    const { data } = await axios.post(`/admin/report/update`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateReport", JSON.stringify(e));
    return null;
  }
};

export const UpdateSupportRequest = async (id, body) => {
  try {
    const { data } = await axios.put(`/admin/requests/${id}`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateSupportRequest", JSON.stringify(e));
    return null;
  }
};

export const GetReferrals = async () => {
  try {
    const { data } = await axios.get(`/admin/referrals`);
    return data;
  } catch (e) {
    HandleAPICatch("GetReferrals", JSON.stringify(e));
    return null;
  }
};

export const GetGlobalConfig = async () => {
  try {
    const { data } = await axios.get(`/admin/config`);
    return data;
  } catch (e) {
    HandleAPICatch("GetGlobalConfig", JSON.stringify(e));
    return null;
  }
};

export const UpdateGlobalConfig = async (body) => {
  try {
    const { data } = await axios.put(`/admin/config`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateGlobalConfig", JSON.stringify(e));
    return null;
  }
};

export const GetNotificationTemplates = async () => {
  try {
    const { data } = await axios.get(`/admin/notification/get`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetNotificationTemplates", JSON.stringify(e));
    return null;
  }
};

export const CreateNotificationTemplate = async (body) => {
  try {
    const { data } = await axios.post(`/admin/notification/create`, body);
    return data;
  } catch (e) {
    HandleAPICatch("CreateNotificationTemplate", JSON.stringify(e));
    return null;
  }
};

export const UpdateNotificationTemplate = async (body) => {
  try {
    const { data } = await axios.post(`/admin/notification/update`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateNotificationTemplate", JSON.stringify(e));
    return null;
  }
};

export const GetUserAnalyticsV1 = async params => {
  try {
    const { data } = await axios.get(`/admin/analytics/user-v1`, { params });

    return data;
  } catch (e) {
    HandleAPICatch("GetUserAnalytics", JSON.stringify(e));
    return null;
  }
};

export const GetUserAnalyticsLeaderboard1 = async () => {
  try {
    const { data } = await axios.get(`/admin/analytics/leaderboard1`);
    return data;
  } catch (e) {
    HandleAPICatch("GetUserAnalyticsLeaderboard1", JSON.stringify(e));
    return null;
  }
};

export const GetUserAnalyticsLeaderboard2 = async () => {
  try {
    const { data } = await axios.get(`/admin/analytics/leaderboard2`);
    return data;
  } catch (e) {
    HandleAPICatch("GetUserAnalyticsLeaderboard2", JSON.stringify(e));
    return null;
  }
};

export const GetUserAnalyticsTotal = async () => {
  try {
    const {data} = await axios.get(`/admin/analytics/totals`);
    return data;
  } catch (e) {
    HandleAPICatch("GetUserAnalytics", JSON.stringify(e));
    return null;
  }
};

export const GetUserAnalytics = async params => {
  try {
    const { data } = await axios.get(`/admin/analytics/user`, { params });

    return data.data;
  } catch (e) {
    HandleAPICatch("GetUserAnalytics", JSON.stringify(e));
    return null;
  }
};

export const GetUserAnalyticV2 = async params => {
  try {
    const { data } = await axios.get(`/admin/explore/user-v2`, { params });

    return data.data;
  } catch (e) {
    HandleAPICatch("GetUserAnalytic", JSON.stringify(e));
    return null;
  }
};

export const GetIndividualUserNotifications = async params => {
  try {
    const { data } = await axios.get(`/admin/notification/individual`, { params });

    return data.data;
  } catch (e) {
    HandleAPICatch("GetIndividualUserNotifications", JSON.stringify(e));
    return null;
  }
};

export const GetVideoAnalytics = async () => {
  try {
    const { data } = await axios.get(`/admin/analytics/video`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetVideoAnalytics", JSON.stringify(e));
    return null;
  }
};

export const GetImageAnalytics = async () => {
  try {
    const { data } = await axios.get(`/admin/analytics/image`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetImageAnalytics", JSON.stringify(e));
    return null;
  }
};

export const GetRoomAnalytics = async () => {
  try {
    const { data } = await axios.get(`/admin/analytics/room`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetRoomAnalytics", JSON.stringify(e));
    return null;
  }
};

export const GetNFTAnalytics = async () => {
  try {
    const { data } = await axios.get(`/admin/analytics/nft`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetNFTAnalytics", JSON.stringify(e));
    return null;
  }
};

export const GetNFTOwners = async (params) => {
  try {
    const { data } = await axios.get(`/admin/analytics/nft-owners`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetNFTOwners", JSON.stringify(e));
    return null;
  }
};

export const GetTeamEmails = async () => {
  try {
    const { data } = await axios.get(`/admin/teamEmail/get`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetTeamEmails", JSON.stringify(e));
    return null;
  }
};

export const CreateTeamEmail = async body => {
  try {
    const { data } = await axios.post(`/admin/teamEmail/create`, body);
    return data;
  } catch (e) {
    HandleAPICatch("CreateTeamEmail", JSON.stringify(e));
    return null;
  }
};

export const DeleteTeamEmail = async (body) => {
  try {
    const { data } = await axios.post(`/admin/teamEmail/delete`, body);
    return data;
  } catch (e) {
    HandleAPICatch("DeleteTeamEmail", JSON.stringify(e));
    return null;
  }
};

export const GetSumBalances = async () => {
  try {
    const { data } = await axios.get(`/admin/transaction/get-sum`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetSumBalances", JSON.stringify(e));
    return null;
  }
};

export const GetThisMonthTransactions = async (params) => {
  try {
    const { data } = await axios.get(`/admin/transaction/get-this`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetThisMonthTransactions", JSON.stringify(e));
    return null;
  }
};

export const GetLastMonthTransactions = async (params) => {
  try {
    const { data } = await axios.get(`/admin/transaction/get-last`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetLastMonthTransactions", JSON.stringify(e));
    return null;
  }
};

export const GetMonthlyTransactions = async (params) => {
  try {
    const { data } = await axios.get(`/admin/transaction/get-monthly`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetMonthlyTransactions", JSON.stringify(e));
    return null;
  }
};

export const uploadImageToS3 = async (imageId, body) => {
  try {
    const { data } = await axios.post(
      `https://mw8hndfto2.execute-api.us-east-1.amazonaws.com/upload/image/${imageId}`,
      body
    );
    return data;
  } catch (e) {
    console.log("uploadImageToS3 ==========>", e);
    return null;
  }
};


export const CreateBlog = async (body) => {
  try {
    const { data } = await axios.post(`/admin/blog/create`, body);
    return data;
  } catch (e) {
    HandleAPICatch("CreateBlog", JSON.stringify(e));
    return null;
  }
};

export const UpdateBlog = async (body) => {
  try {
    const { data } = await axios.post(`/admin/blog/update`, body);
    return data;
  } catch (e) {
    HandleAPICatch("UpdateBlog", JSON.stringify(e));
    return null;
  }
};

export const GetBrands = async (params) => {
  try {
    const { data } = await axios.get(`/admin/brand/get`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetBrands", JSON.stringify(e));
    return null;
  }
};

export const GetCollections = async (params) => {
  try {
    const { data } = await axios.get(`/admin/collection/get`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetCollections", JSON.stringify(e));
    return null;
  }
};

export const CreateBulkKlikPasses = async (body) => {
  try {
    const { data } = await axios.post(`/admin/klikPass/create-bulk`, body);
    return data;
  } catch (e) {
    HandleAPICatch("CreateBulkKlikPasses", JSON.stringify(e));
    return null;
  }
};

export const CreateBulkVideos = async (body) => {
  try {
    const { data } = await axios.post(`/admin/video/create-bulk`, body);
    return data;
  } catch (e) {
    HandleAPICatch("CreateBulkVideos", JSON.stringify(e));
    return null;
  }
};

export const SendingEmailToUser = async (body) => {
  try {
    const { data } = await axios.post(`/admin/send-email`, body);
    return data;
  } catch (e) {
    HandleAPICatch("SendingEmailToUser", JSON.stringify(e));
    return null;
  }
};

export const GetBlockchainExchangeRate = async () => {
  try {
    const { data } = await axios.get(`/app/exchangeRate`);
    return data.data;
  } catch (e) {
    HandleAPICatch("GetBlockchainExchangeRate", JSON.stringify(e));
    return null;
  }
};

export const CheckEmails = async (params) => {
  try {
    const { data } = await axios.get(`/admin/email-checking`, { params });
    return data;
  } catch (e) {
    HandleAPICatch("CheckEmails", JSON.stringify(e));
    return null;
  }
};

export const GetEmailTemplates = async (params) => {
  try {
    const { data } = await axios.get(`/admin/email-template/get`, { params });
    return data.data;
  } catch (e) {
    HandleAPICatch("GetEmailTemplates", JSON.stringify(e));
    return null;
  }
};