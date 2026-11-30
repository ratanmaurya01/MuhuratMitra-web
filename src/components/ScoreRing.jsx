export function ScoreRing({ score }) {
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  return (
    <div className="relative flex size-44 items-center justify-center">
      <svg
        viewBox="0 0 160 160"
        className="size-full -rotate-90"
        role="img"
        aria-label={`Muhurat score ${score} out of 100`}
      >
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          className="stroke-muted"
          strokeWidth="11"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          className="stroke-primary transition-all duration-1000"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold tabular-nums text-foreground">
          {score}
        </span>

        <span className="mt-1 text-xs text-muted-foreground">
          out of 100
        </span>
      </div>
    </div>
  );
}

