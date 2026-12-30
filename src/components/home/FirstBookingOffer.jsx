
import Link from "next/link";
import { Gift, ArrowRight, Sparkles } from "lucide-react";

export default function FirstBookingOffer() {
  return (
    <Link
      href="/pandits"
      className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[#EBCB91] bg-gradient-to-r from-[#FFF0D5] via-[#FFF8E9] to-[#FCE5D6] p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5"
    >
      <div className="absolute -right-8 -top-10 size-28 rounded-full bg-[#E9A84C]/10 blur-xl" />

      <div className="relative flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#A85B28] text-white shadow-sm sm:size-12">
          <Gift size={23} />
        </div>

        <div>
          <div className="mb-1 flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#C77A24]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A85B28]">
              Special Welcome Offer
            </span>
          </div>

          <h3 className="text-sm font-bold text-[#572B1E] sm:text-lg">
            First Booking FREE! 🎉
          </h3>

          <p className="mt-0.5 text-[11px] text-[#805B45] sm:text-sm">
            Book your first Pandit with us and enjoy a special offer.
          </p>
        </div>
      </div>

      <div className="relative flex shrink-0 items-center gap-1 rounded-full bg-[#A85B28] px-3 py-2 text-[10px] font-semibold text-white sm:text-xs">
        Book Now
        <ArrowRight size={14} />
      </div>
    </Link>
  );
}
