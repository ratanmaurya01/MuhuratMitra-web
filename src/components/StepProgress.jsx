import { Check } from "lucide-react";
import { STEP_LABELS } from "@/constants/muhurat";

export function StepProgress({ step }) {
  return (
    <div className="mb-2">
      <div className="mb-1 flex items-center justify-between gap-2">
        {STEP_LABELS.map((label, index) => {
          const number = index + 1;
          const completed = number < step;
          const active = number === step;

          return (
            <div
              key={label}
              className="flex min-w-0 flex-1 flex-col items-center gap-2"
            >
              <div
                className={`flex size-7 items-center justify-center rounded-full text-xs font-semibold ${
                  completed
                    ? "bg-primary text-primary-foreground"
                    : active
                      ? "border-2 border-primary bg-saffron-light text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {completed ? <Check size={16} /> : number}
              </div>

              <span
                className={`truncate text-center text-[10px] font-medium sm:text-xs ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>
    </div>
  );
}

