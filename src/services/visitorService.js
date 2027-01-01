

import { apiCall } from "@/lib/api"; // apne existing apiCall import path ke according adjust karna

export const getVisitorStats = async () => {
    const response = await apiCall({
        endpoint: "/visitors/stats",
        method: "GET",
    });
    return response?.data || [];
};

export const trackVisitor = (data) =>
    apiCall({
        endpoint: "/visitors/track",
        method: "POST",
        data,
    });