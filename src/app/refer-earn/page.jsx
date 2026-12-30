
"use client";

import React, { useContext } from "react";
import Link from "next/link";
import {
    Gift,
    Users,
    Wallet,
    LockKeyhole,
    Share2,
    MessageCircle,
    Sparkles,
    Trophy,
    ArrowRight,
    LogIn,
} from "lucide-react";

import { AuthContext } from "@/context/AuthContext";

export default function Page() {
    const { user, loading, isAuthenticated } = useContext(AuthContext);


    console.log("My Referral Code:", user?.referralCode);


    // Loading state
    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#FFFCF5]">
                <div className="size-10 animate-spin rounded-full border-4 border-[#E8D5C3] border-t-[#853C27]" />
            </main>
        );
    }

    // Not logged in
    if (!isAuthenticated) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#FFFCF5] px-4 py-12 text-[#3F211B]">
                <div className="w-full max-w-lg rounded-3xl border border-[#F0E2D3] bg-white p-8 text-center shadow-lg sm:p-12">

                    <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-[#FFF0DF] text-[#A9562D]">
                        <LockKeyhole size={38} />
                    </div>

                    <div className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-[#B66B35]">
                        <Sparkles size={17} />
                        MUHURATMITRA REWARDS
                    </div>

                    <h1 className="mt-4 text-3xl font-bold">
                        Refer & Earn
                    </h1>

                    <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#92766A]">
                        Invite your friends and family to MuhuratMitra.
                        Share happiness and enjoy exciting referral rewards.
                    </p>

                    <div className="mt-8 space-y-3 rounded-2xl bg-[#FFFCF5] p-5 text-left">
                        <div className="flex items-center gap-3">
                            <Gift className="text-[#B66B35]" size={21} />
                            <span className="text-sm font-medium">
                                Get your unique referral code
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <Users className="text-[#B66B35]" size={21} />
                            <span className="text-sm font-medium">
                                Invite friends and family
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <Wallet className="text-[#B66B35]" size={21} />
                            <span className="text-sm font-medium">
                                Earn rewards on successful referrals
                            </span>
                        </div>
                    </div>

                    <Link
                        href="/login?redirect=%2Frefer-earn"
                        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#853C27] px-6 py-4 font-semibold text-white transition hover:bg-[#6B291E]"
                    >
                        <LogIn size={19} />
                        Login First to Continue
                        <ArrowRight size={18} />
                    </Link>

                    <p className="mt-5 text-xs text-[#92766A]">
                        Please login to access your referral dashboard.
                    </p>
                </div>
            </main>
        );
    }


      const referralLink = user?.referralCode
            ? `${window.location.origin}/register?ref=${encodeURIComponent(user.referralCode)}`
            : "";

            

    // Logged-in user
    const handleWhatsAppShare = () => {
        const referralCode = user?.referralCode;
        if (!referralCode) {
            alert("Your referral code is not available yet.");
            return;
        }

      
        const message = `🙏 Join MuhuratMitra!

Find daily Panchang, auspicious Muhurat and trusted Pandits.

Join using my referral link:
${referralLink}`;
        window.open(
            `https://wa.me/?text=${encodeURIComponent(message)}`,
            "_blank",
            "noopener,noreferrer"
        );
    };


    const handleCopyReferralLink = async () => {
        if (!referralLink) return;

        try {
            await navigator.clipboard.writeText(referralLink);
            toast.success("Referral link copied!");
        } catch (error) {
            toast.error("Unable to copy referral link.");
        }
    };



    return (
        <main className="min-h-screen bg-[#FFFCF5] px-4 py-10 text-[#3F211B] sm:px-6">
            <div className="mx-auto max-w-6xl space-y-8">

                {/* Welcome */}
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5B211A] via-[#853C27] to-[#B66B35] px-6 py-12 text-center text-white sm:py-16">
                    <div className="relative z-10">
                        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-white/10">
                            <Gift size={34} />
                        </div>

                        <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-orange-200">
                            MuhuratMitra Rewards
                        </p>

                        <h1 className="mt-3 text-3xl font-bold sm:text-5xl">
                            Welcome, {user?.name || "User"}!
                        </h1>

                        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-orange-100">
                            Share happiness with your friends and family.
                            Invite them to MuhuratMitra and enjoy exciting rewards.
                        </p>

                        <button
                            onClick={handleWhatsAppShare}
                            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-[#71301F] transition hover:bg-orange-50"
                        >
                            <Share2 size={19} />
                            Invite Friends
                        </button>
                    </div>
                </section>

                {/* Stats */}
                <section className="grid gap-4 sm:grid-cols-3">
                    {[
                        { label: "Total Referrals", value: "—", icon: Users },
                        { label: "Successful Referrals", value: "—", icon: Trophy },
                        { label: "Total Rewards", value: "—", icon: Wallet },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className="rounded-2xl border border-[#F0E2D3] bg-white p-6 shadow-sm"
                        >
                            <div className="flex justify-between">
                                <p className="text-sm text-[#92766A]">{item.label}</p>
                                <item.icon size={22} className="text-[#B66B35]" />
                            </div>
                            <h2 className="mt-4 text-3xl font-bold">{item.value}</h2>
                        </div>
                    ))}
                </section>

                {/* Referral Code */}
                <section className="rounded-3xl border border-[#F0E2D3] bg-white p-6 sm:p-8">
                    <div className="flex items-center gap-3">
                        <Gift className="text-[#B66B35]" size={25} />
                        <div>
                            <h2 className="text-xl font-bold">Your Referral Code</h2>
                            <p className="text-sm text-[#92766A]">
                                Your unique referral code will appear here.
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 rounded-xl border border-dashed border-[#D8B99E] bg-[#FFFCF5] p-5 text-center">
                        <p className="font-semibold text-[#853C27]">
                            {user?.referralCode || "Referral code not generated"}
                        </p>
                    </div>
                </section>

                {/* How it works */}
                <section>
                    <h2 className="mb-6 text-center text-2xl font-bold">
                        How It Works
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-3">
                        {[
                            {
                                icon: Share2,
                                title: "Invite Friends",
                                desc: "Share your referral link with friends.",
                            },
                            {
                                icon: Users,
                                title: "They Join",
                                desc: "Your friends register using your referral link.",
                            },
                            {
                                icon: Gift,
                                title: "Earn Rewards",
                                desc: "Receive rewards when referral conditions are completed.",
                            },
                        ].map((item, index) => (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-[#F0E2D3] bg-white p-6 text-center"
                            >
                                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#FFF0DF] text-[#A9562D]">
                                    <item.icon size={26} />
                                </div>
                                <p className="mt-4 text-xs font-bold text-[#B66B35]">
                                    STEP 0{index + 1}
                                </p>
                                <h3 className="mt-2 font-bold">{item.title}</h3>
                                <p className="mt-2 text-sm leading-6 text-[#92766A]">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* WhatsApp */}
                <section className="rounded-3xl bg-[#FFF0DF] p-8 text-center">
                    <h2 className="text-2xl font-bold">
                        Good Things Are Meant to Be Shared!
                    </h2>

                    <p className="mt-3 text-sm text-[#92766A]">
                        Invite your loved ones to MuhuratMitra.
                    </p>



                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={handleCopyReferralLink}
                            disabled={!referralLink}
                            className="rounded-xl bg-gray-900 px-5 py-3 text-white"
                        >
                            Copy Referral Link
                        </button>

                        <button
                            onClick={handleWhatsAppShare}
                            disabled={!referralLink}
                            className="rounded-xl bg-green-600 px-5 py-3 text-white"
                        >
                            Share on WhatsApp
                        </button>
                    </div>




                    {/* 
          <button
            onClick={handleWhatsAppShare}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#853C27] px-7 py-3 font-semibold text-white hover:bg-[#6B291E]"
          >
            <MessageCircle size={19} />
            Share on WhatsApp
          </button> */}

                </section>

            </div>
        </main>
    );
}
