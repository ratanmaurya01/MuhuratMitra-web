

"use client";

import { ArrowUpRight, Code2, Handshake, Sparkles } from "lucide-react";

const ProjectForSale = () => {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#E8C9A7] bg-gradient-to-r from-[#3F211B] to-[#70402D] p-5 text-white shadow-lg sm:p-8">
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#D9A45B]/20 blur-2xl" />

      <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#D9A45B]/20 px-3 py-1 text-xs font-semibold text-[#F5C985]">
            <Sparkles size={14} />
            Exclusive Opportunity
          </span>

          <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
            Complete MuhuratMitra Project
            <span className="block text-[#F5C985]">
              Available for Sale
            </span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
            A ready-made astrology and Pandit booking platform
            with Panchang, Muhurat, Festival Hub, AI Assistant,
            Admin Dashboard and more.
          </p>

          <div className="mt-5 flex flex-wrap gap-3 text-xs text-white/85">
            <span className="flex items-center gap-1.5">
              <Code2 size={15} /> Complete Source Code
            </span>
            <span className="flex items-center gap-1.5">
              <Handshake size={15} /> Full Project Transfer
            </span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
          <a
            href="mailto:your-email@example.com?subject=Inquiry%20for%20MuhuratMitra%20Project"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E9B66E] px-6 py-3 text-sm font-bold text-[#3F211B] transition hover:bg-[#F5C985]"
          >
            Interested in Buying
            <ArrowUpRight size={18} />
          </a>

          <a
            href="https://muhuratmitra.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-white/30 px-6 py-3 text-center text-sm font-semibold transition hover:bg-white/10"
          >
            Explore Live Demo
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectForSale;
