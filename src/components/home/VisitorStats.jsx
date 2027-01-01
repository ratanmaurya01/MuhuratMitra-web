
"use client";

import { getVisitorStats, trackVisitor } from "@/services/visitorService";
import { useCallback, useEffect, useState } from "react";
import { Users, Eye } from "lucide-react";


export default function VisitorStats() {
  const [stats, setStats] = useState({
    liveVisitors: 0,
    totalVisits: 0,
  });
  const [loading, setLoading] = useState(true);
  const updateStats = useCallback(async () => {
    try {
      const response = await getVisitorStats();

      setStats({
        liveVisitors: Number(response?.liveVisitors || 0),
        totalVisits: Number(response?.totalVisits || 0),
      });
    } catch (error) {
      console.error("Visitor stats error:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleVisitorTracking = useCallback(async () => {
    try {
      await trackVisitor();
      await updateStats();
    } catch (error) {
      console.error("Visitor tracking error:", error);
    }
  }, [updateStats]);

  useEffect(() => {
    handleVisitorTracking();

    const interval = setInterval(() => {
      handleVisitorTracking();
    }, 30000);

    return () => clearInterval(interval);
  }, [handleVisitorTracking]);



  return (
    <div className="
        flex items-center gap-4
        rounded-2xl border border-white/25
        bg-[#3D1D16]/65
        px-4 py-2.5
        text-white shadow-xl
        backdrop-blur-xl
        ring-1 ring-white/10
    ">
      {/* Live Visitors */}
      <div className="flex items-center gap-2.5">

        <div className="
                relative flex size-9 shrink-0
                items-center justify-center
                rounded-full bg-emerald-400/15
                ring-1 ring-emerald-300/20
            ">
          <span className="
                    absolute right-1 top-1
                    size-2 rounded-full
                    bg-emerald-400
                    shadow-[0_0_8px_rgba(52,211,153,0.9)]
                    animate-pulse
                " />
          <Users
            size={17}
            className="text-emerald-300"
          />
        </div>

        <div className="min-w-[48px]">
          <p className="
                    text-[10px] font-medium
                    tracking-wide text-white/65
                ">
            Live Visitors
          </p>

          <p className="
                    text-lg font-bold leading-tight
                    tabular-nums text-white
                ">
            {loading
              ? "..."
              : stats.liveVisitors.toLocaleString("en-IN")}
          </p>
        </div>

      </div>

      {/* Divider */}
      <div className="h-9 w-px bg-white/20" />

      {/* Total Visits */}
      <div className="flex items-center gap-2.5">

        <div className="
                flex size-9 shrink-0
                items-center justify-center
                rounded-full bg-orange-300/15
                ring-1 ring-orange-200/20
            ">
          <Eye
            size={18}
            className="text-orange-200"
          />
        </div>

        <div className="min-w-[48px]">
          <p className="
                    text-[10px] font-medium
                    tracking-wide text-white/65
                ">
            Total Visits
          </p>

          <p className="
                    text-lg font-bold leading-tight
                    tabular-nums text-white
                ">
            {loading
              ? "..."
              : stats.totalVisits.toLocaleString("en-IN")}
          </p>
        </div>

      </div>

    </div>
  );



}
