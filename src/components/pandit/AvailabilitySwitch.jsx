
"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Wifi, WifiOff } from "lucide-react";
import { updatePanditAvailability } from "@/services/panditService";

export default function AvailabilitySwitch({
  initialAvailability = false,
  onAvailabilityChange,
  onProfileFallback,
}) {
  const [isAvailable, setIsAvailable] = useState(
    Boolean(initialAvailability)
  );

  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState("");

  useEffect(() => {
    setIsAvailable(Boolean(initialAvailability));
  }, [initialAvailability]);

  async function handleToggle() {
    if (loading) return;

    const previousValue = isAvailable;
    const newValue = !previousValue;

    setIsAvailable(newValue);
    setLoading(true);
    setSnackbar("");

    try {
      // Primary API request
      try {
        await updatePanditAvailability(newValue);
      } catch (primaryError) {
        console.error("Availability API failed:", primaryError);

        // Fallback to existing profile update function
        if (typeof onProfileFallback !== "function") {
          throw primaryError;
        }

        await onProfileFallback(newValue);
      }

      // Persist confirmed state locally
      localStorage.setItem(
        "pandit_is_available",
        String(newValue)
      );

      onAvailabilityChange?.(newValue);

      setSnackbar(
        newValue
          ? "Your availability is now Active."
          : "Your availability is now Inactive."
      );
    } catch (error) {
      console.error("Failed to update availability:", error);

      setIsAvailable(previousValue);

      setSnackbar(
        "Unable to update availability. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!snackbar) return;

    const timeout = setTimeout(() => {
      setSnackbar("");
    }, 3000);

    return () => clearTimeout(timeout);
  }, [snackbar]);

  return (
    <>
      <div className="flex items-center gap-3 rounded-2xl border border-[#eadfd2] bg-white px-3 py-2.5 shadow-sm">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
            isAvailable
              ? "bg-green-50 text-green-600"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {isAvailable ? (
            <Wifi size={18} />
          ) : (
            <WifiOff size={18} />
          )}
        </div>

        <div className="min-w-0">
          <p className="text-xs text-[#88786d]">
            Availability
          </p>

          <p
            className={`text-sm font-bold ${
              isAvailable
                ? "text-green-700"
                : "text-gray-600"
            }`}
          >
            {isAvailable ? "Active" : "Inactive"}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-label="Pandit availability"
          aria-checked={isAvailable}
          aria-busy={loading}
          disabled={loading}
          onClick={handleToggle}
          className={`relative ml-2 inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8590c] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 ${
            isAvailable ? "bg-green-600" : "bg-gray-300"
          }`}
        >
          <span
            className={`inline-flex h-5 w-5 items-center justify-center rounded-full bg-white shadow transition-transform duration-200 ${
              isAvailable ? "translate-x-6" : "translate-x-1"
            }`}
          >
            {loading && (
              <Loader2
                size={12}
                className="animate-spin text-[#e8590c]"
              />
            )}
          </span>
        </button>
      </div>

      {/* Snackbar */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-xl transition-all duration-300 ${
          snackbar
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        } ${
          snackbar.startsWith("Unable")
            ? "bg-red-600"
            : "bg-[#39251d]"
        }`}
      >
        {!snackbar.startsWith("Unable") && (
          <Check size={17} className="text-green-400" />
        )}

        {snackbar}
      </div>
    </>
  );
}
