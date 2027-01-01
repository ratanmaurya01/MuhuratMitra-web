
"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Sun,
} from "lucide-react";
import VisitorStats from "./VisitorStats";

function getIndianDateTime() {
  const now = new Date();
  const date = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(now);

  const time = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(now);

  const hour = Number(
    new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone: "Asia/Kolkata",
    }).format(now)
  );

  let greeting = "Good Night";

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
  }

  return { date, time, greeting };
}



export default function WelcomeHero({ citySelect }) {
  const [dateTime, setDateTime] = useState(null);
  useEffect(() => {
    const updateClock = () => {
      setDateTime(getIndianDateTime());
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (



    <section className="
  relative isolate flex min-h-[360px] flex-col justify-end
  overflow-hidden rounded-[30px]
  border border-[#E8D5C1]
  bg-[#6F3828]
  p-6 shadow-[0_12px_30px_rgba(83,43,27,0.16)]
  sm:p-9
">

      {/* Background Image */}
      <div
        className="
      absolute inset-0 -z-20
      bg-cover bg-center
      scale-105
    "
        style={{
          backgroundImage: "url('/images/varanasi-ghat.png')",
        }}
      />

      {/* Dark Overlay */}
      <div className="
    absolute inset-0 -z-10
    bg-gradient-to-r
    from-[#35170F]/85
    via-[#492318]/65
    to-[#35170F]/35
  " />

      {/* Top Bar */}
      <div className="
    absolute left-3 right-3 top-4 z-10
    flex items-start justify-between gap-2
    sm:left-6 sm:right-6 sm:top-6
  ">

        {/* Date */}
        <div className="
      inline-flex min-w-0 items-center gap-1.5
      rounded-full border border-white/30
      bg-[#fffaf0]/95 px-2 py-1.5
      text-[#68402d] shadow-md backdrop-blur-md
      sm:gap-2 sm:px-2.5 sm:py-2
    ">
          <div className="
        flex size-6 shrink-0 items-center justify-center
        rounded-full bg-[#fff0d8] text-[#d95718] sm:size-7
      ">
            <CalendarDays size={12} className="sm:size-[14px]" />
          </div>

          <div className="min-w-0">
            <p className="whitespace-nowrap text-[8px] font-semibold leading-tight sm:text-[10px]">
              {dateTime?.date || "Loading date..."}
            </p>

            <p className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-[8px] font-medium leading-tight text-[#b96b3d] sm:text-[10px]">
              <span className="size-1 animate-pulse rounded-full bg-green-500 sm:size-1.5" />
              {dateTime?.time || "--:--:--"}
            </p>
          </div>
        </div>

        {/* Location + Visitor Stats */}
        <div className="flex shrink-0 flex-col items-end gap-2">
          <div className="w-auto max-w-[160px] overflow-hidden [&>*]:!max-w-full">
            {citySelect}
          </div>

          <VisitorStats />
        </div>

      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-2xl text-white">

        <div className="
      mb-3 inline-flex items-center gap-2
      rounded-full border border-white/15
      bg-black/20 px-3 py-1.5
      text-xs text-white/95 backdrop-blur-md
    ">
          <Sun size={15} />
          Your Daily Spiritual Guidance
        </div>


        <h1 className="font-display text-3xl font-semibold tracking-tight text-white drop-shadow-lg sm:text-5xl">
          {dateTime?.greeting || "Good Morning"} 🙏
        </h1>

        <p className="
      mt-3 max-w-xl text-base leading-relaxed
      text-white drop-shadow-md sm:text-xl
    ">
          Plan auspicious rituals with the Vedic Panchang
          and experienced pandits.
        </p>

      </div>
    </section>
  );
}
