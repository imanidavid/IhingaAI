import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-sm">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5 text-primary-foreground"
          aria-hidden="true"
        >
          <path
            d="M12 2c-3 4-6 6.5-6 11a6 6 0 1 0 12 0c0-4.5-3-7-6-11Z"
            fill="currentColor"
          />
          <path
            d="M12 8v9M12 12.5 9.5 10M12 14.5l2.5-2.5"
            stroke="var(--primary)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight text-foreground">
        IHINGA<span className="text-primary"> AI</span>
      </span>
    </span>
  );
}
