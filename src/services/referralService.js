import { apiCall } from "@/lib/api";

// Get referral dashboard
export const getReferralDashboard = async () => {
    return apiCall({
        endpoint: "/referrals/dashboard",
        method: "GET",
    });
};

// Get referral history
export const getReferralHistory = async () => {
    return apiCall({
        endpoint: "/referrals/history",
        method: "GET",
    });
};
