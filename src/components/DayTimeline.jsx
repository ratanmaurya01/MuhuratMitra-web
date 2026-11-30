export function DayTimeline({ segments }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h3 className="font-semibold text-foreground">
        Daily Time Analysis
      </h3>

      <p className="mt-1 text-sm text-muted-foreground">
        Favorable, caution, and Rahu Kaal time periods
      </p>

      <div className="mt-6 flex h-5 overflow-hidden rounded-full">
        {segments.map((segment, index) => (
          <div
            key={index}
            className={`${
              segment.type === "safe"
                ? "bg-primary"
                : segment.type === "caution"
                  ? "bg-gold"
                  : "bg-destructive"
            }`}
            style={{
              flex: segment.type === "avoid" ? 1.5 : 1,
            }}
            title={`${segment.label}: ${segment.start} – ${segment.end}`}
          />
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {segments.map((segment, index) => (
          <div key={index} className="flex items-start gap-2">
            <span
              className={`mt-1.5 size-2.5 shrink-0 rounded-full ${
                segment.type === "safe"
                  ? "bg-primary"
                  : segment.type === "caution"
                    ? "bg-gold"
                    : "bg-destructive"
              }`}
            />

            <div>
              <p className="text-xs font-semibold text-foreground">
                {segment.label}
              </p>

              <p className="mt-0.5 text-xs text-muted-foreground">
                {segment.start} – {segment.end}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        This is demo timeline data. Actual Rahu Kaal should be calculated for
        the selected location using local sunrise and sunset.
      </p>
    </div>
  );
}

