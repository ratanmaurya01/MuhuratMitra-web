
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Clock3,
  Star,
  Trash2,
  ArrowLeft,
  Sparkles,
  RefreshCw,
} from "lucide-react";

import {
  getMyMuhuratHistory,
  deleteMuhurat,
} from "@/services/muhuratService";

function formatDate(date) {
  if (!date) return "Date not available";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getScoreColor(score) {
  if (score >= 80) return "text-green-700 bg-green-50";
  if (score >= 60) return "text-amber-700 bg-amber-50";
  return "text-red-700 bg-red-50";
}

function getScoreLabel(score) {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  return "Average";
}

function SavedMuhuratCard({ item, onDelete }) {
  const score = Number(item.score ?? item.result?.score ?? 0);

  return (
    <article className="group rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-[0_4px_18px_rgba(75,45,25,0.04)] transition hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(75,45,25,0.09)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-flex rounded-full bg-[#fff3e8] px-3 py-1 text-xs font-semibold capitalize text-[#c65b19]">
            {item.category || "General"}
          </span>

          <h2 className="mt-3 text-lg font-bold capitalize text-[#39251d]">
            {item.event || "Muhurat"}
          </h2>

          <div className="mt-2 flex items-center gap-1.5 text-sm text-[#88786d]">
            <MapPin size={15} />
            <span>{item.city || "Location not available"}</span>
          </div>
        </div>

        <div className="shrink-0 text-center">
          <div
            className={`flex h-14 w-14 flex-col items-center justify-center rounded-full ${getScoreColor(score)}`}
          >
            <span className="text-lg font-bold">{score}</span>
            <span className="text-[9px] font-semibold">SCORE</span>
          </div>
        </div>
      </div>

      <div className="my-4 grid grid-cols-2 gap-3 rounded-xl bg-[#fffaf4] p-3">
        <div>
          <p className="text-xs text-[#9b8b7d]">Selected Date</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#493126]">
            <CalendarDays size={14} className="text-[#d66b27]" />
            {formatDate(item.selected_date || item.selectedDate)}
          </p>
        </div>

        <div>
          <p className="text-xs text-[#9b8b7d]">Rating</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#493126]">
            <Star size={14} className="text-[#d69a17]" />
            {getScoreLabel(score)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#f0e8df] pt-3">
        <div className="text-xs text-[#9b8b7d]">
          Saved on {formatDate(item.created_at || item.createdAt)}
        </div>

        <button
          type="button"
          onClick={() => onDelete(item.id)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </article>
  );
}

function LoadingCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#eadfd2] bg-white p-5">
      <div className="h-5 w-24 rounded bg-[#eee5dc]" />
      <div className="mt-4 h-6 w-40 rounded bg-[#eee5dc]" />
      <div className="mt-3 h-4 w-28 rounded bg-[#eee5dc]" />
      <div className="mt-5 h-16 rounded-xl bg-[#f5eee7]" />
      <div className="mt-4 h-8 rounded bg-[#eee5dc]" />
    </div>
  );
}

export default function SavedMuhuratsPage() {
  const [muhurats, setMuhurats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  async function fetchMuhurats() {
    try {
      setLoading(true);
      setError("");

      const response = await getMyMuhuratHistory();

      const records =
        response?.data?.data ??
        response?.data ??
        response?.muhurats ??
        [];

      setMuhurats(Array.isArray(records) ? records : []);
    } catch (err) {
      console.error("Failed to fetch saved Muhurats:", err);
      setError("Unable to load your saved Muhurats. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMuhurats();
  }, []);

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this saved Muhurat?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      await deleteMuhurat(id);

      setMuhurats((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      console.error("Failed to delete Muhurat:", err);
      alert("Unable to delete this Muhurat. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#fffaf4] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/account"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#88786d] transition hover:text-[#c65b19]"
          >
            <ArrowLeft size={17} />
            Back to Account
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[#d66b27]">
                <Sparkles size={18} />
                <span className="text-xs font-bold uppercase tracking-[0.18em]">
                  Your Personal Collection
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-[#39251d] sm:text-4xl">
                Saved Muhurats
              </h1>

              <p className="mt-2 text-sm text-[#88786d] sm:text-base">
                View and manage all your saved auspicious timings.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchMuhurats}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#eadfd2] bg-white px-4 py-3 text-sm font-semibold text-[#493126] shadow-sm transition hover:bg-[#fff3e8] disabled:opacity-50 sm:self-auto"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>

        {/* Count */}
        {!loading && !error && (
          <div className="mb-5 text-sm text-[#88786d]">
            <span className="font-bold text-[#493126]">
              {muhurats.length}
            </span>{" "}
            saved {muhurats.length === 1 ? "Muhurat" : "Muhurats"}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
            <p className="text-sm font-medium text-red-700">{error}</p>
            <button
              type="button"
              onClick={fetchMuhurats}
              className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <LoadingCard key={index} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && muhurats.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[#e6d6c6] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff3e8] text-[#d66b27]">
              <CalendarDays size={30} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#39251d]">
              No Saved Muhurats Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#88786d]">
              Your generated Muhurat results will appear here automatically.
              Start by finding an auspicious date for your next important event.
            </p>

            <Link
              href="/muhurat"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#e8590c] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-900/10 transition hover:bg-[#ca4d0a]"
            >
              Find Muhurat
              <Sparkles size={16} />
            </Link>
          </div>
        )}

        {/* Muhurat List */}
        {!loading && !error && muhurats.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {muhurats.map((item) => (
              <div key={item.id} className="relative">
                <SavedMuhuratCard
                  item={item}
                  onDelete={handleDelete}
                />

                {deletingId === item.id && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/70">
                    <RefreshCw
                      size={24}
                      className="animate-spin text-[#e8590c]"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
