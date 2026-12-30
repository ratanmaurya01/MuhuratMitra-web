
"use client";

import { useEffect, useState } from "react";
import {
    getReferralDashboard,
    getReferralHistory,
} from "@/services/referralService";

export default function ReferralDashboardPage() {
    const [dashboard, setDashboard] = useState(null);
    const [referrals, setReferrals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setLoading(true);
                setError("");

                const [dashboardResponse, historyResponse] =
                    await Promise.all([
                        getReferralDashboard(),
                        getReferralHistory(),
                    ]);

                setDashboard(dashboardResponse.data);
                setReferrals(
                    historyResponse.data.referrals || []
                );
            } catch (err) {
                setError(
                    err.message || "Unable to load referral dashboard."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const stats = dashboard?.stats || {};
    const rewards = dashboard?.rewards || {};
    const user = dashboard?.user || {};

    const referralLink = user.referral_code
        ? `${window.location.origin}/register?ref=${encodeURIComponent(
              user.referral_code
          )}`
        : "";

    const copyReferralLink = async () => {
        try {
            await navigator.clipboard.writeText(referralLink);
            alert("Referral link copied successfully!");
        } catch {
            alert("Unable to copy referral link.");
        }
    };

    const shareWhatsApp = () => {
        const message =
            `Join MuhuratMitra using my referral link!\n${referralLink}`;

        window.open(
            `https://wa.me/?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    };

    if (loading) {
        return (
            <div className="p-6 space-y-4">
                <div className="h-8 w-64 animate-pulse rounded-lg bg-gray-200" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div
                            key={item}
                            className="h-28 animate-pulse rounded-xl bg-gray-100"
                        />
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6">
                <p className="text-red-600">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-3 rounded-lg bg-gray-900 px-4 py-2 text-white"
                >
                    Retry
                </button>
            </div>
        );
    }

    const statCards = [
        {
            title: "Total Referrals",
            value: stats.totalReferrals || 0,
        },
        {
            title: "Successful Referrals",
            value: stats.successfulReferrals || 0,
        },
        {
            title: "Pending Referrals",
            value: stats.pendingReferrals || 0,
        },
        {
            title: "Total Rewards",
            value: `₹${rewards.totalRewards || 0}`,
        },
    ];

    return (
        <div className="space-y-7 p-4 sm:p-6">

            {/* Header */}
            <div>
                <p className="text-sm text-amber-600 font-medium">
                    MUHURATMITRA REWARDS
                </p>

                <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                    Welcome, {user.name}!
                </h1>

                <p className="mt-2 text-gray-500">
                    Invite your friends and earn exciting rewards.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map((card) => (
                    <div
                        key={card.title}
                        className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                    >
                        <p className="text-sm text-gray-500">
                            {card.title}
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-gray-900">
                            {card.value}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Referral Code */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-7">
                <h2 className="text-xl font-bold text-gray-900">
                    Your Referral Code
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                    Share your unique code with friends and family.
                </p>

                <div className="mt-5 inline-block rounded-xl border border-amber-200 bg-white px-5 py-3">
                    <span className="text-xl font-bold tracking-wider text-amber-700">
                        {user.referral_code || "Not available"}
                    </span>
                </div>

                <div className="mt-5 break-all rounded-xl bg-white p-3 text-sm text-gray-600">
                    {referralLink || "Referral link unavailable"}
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                    <button
                        onClick={copyReferralLink}
                        disabled={!referralLink}
                        className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                    >
                        Copy Referral Link
                    </button>

                    <button
                        onClick={shareWhatsApp}
                        disabled={!referralLink}
                        className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                    >
                        Share on WhatsApp
                    </button>
                </div>
            </div>

            {/* Coupon Summary */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <h2 className="text-lg font-bold text-gray-900">
                    My Reward Coupons
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[
                        ["Active Coupons", rewards.activeCoupons],
                        ["Used Coupons", rewards.usedCoupons],
                        ["Expired Coupons", rewards.expiredCoupons],
                    ].map(([title, value]) => (
                        <div
                            key={title}
                            className="rounded-xl bg-gray-50 p-4"
                        >
                            <p className="text-sm text-gray-500">
                                {title}
                            </p>
                            <p className="mt-2 text-2xl font-bold">
                                {value || 0}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Referral History */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 p-5">
                    <h2 className="text-lg font-bold text-gray-900">
                        Referral History
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Track your invited friends and their status.
                    </p>
                </div>

                {referrals.length === 0 ? (
                    <div className="p-10 text-center text-gray-500">
                        No referrals yet. Start inviting your friends!
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-gray-600">
                                <tr>
                                    <th className="p-4">User</th>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Status</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {referrals.map((item) => (
                                    <tr key={item.id}>
                                        <td className="p-4 font-medium">
                                            {item.referredUserName}
                                        </td>

                                        <td className="p-4 text-gray-500">
                                            {item.createdAt
                                                ? new Date(
                                                      item.createdAt
                                                  ).toLocaleDateString("en-IN")
                                                : "-"}
                                        </td>

                                        <td className="p-4">
                                            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
