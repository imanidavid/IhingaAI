import { motion } from "motion/react";
import {
  ArrowUpRight,
  Play,
  CloudRain,
  Sprout,
  ShieldAlert,
  Activity,
  Satellite,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function DataStream({ top, delay, duration }: { top: string; delay: number; duration: number }) {
  return (
    <span
      className="pointer-events-none absolute left-0 h-px w-40 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      style={{
        top,
        animation: `drift ${duration}s linear ${delay}s infinite`,
      }}
    />
  );
}

const metrics = [
  { label: "Climate Risk Score", value: "Low", tone: "text-primary", sub: "18 / 100" },
  { label: "Rainfall Forecast", value: "42mm", tone: "text-sky", sub: "Next 7 days" },
  { label: "Yield Prediction", value: "+12%", tone: "text-primary", sub: "vs last season" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src="/rwanda-hero.png"
          alt="Aerial view of Rwanda's terraced agricultural hills at golden hour"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/30 to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <DataStream top="22%" delay={0} duration={9} />
        <DataStream top="40%" delay={2.5} duration={11} />
        <DataStream top="64%" delay={4} duration={8} />
        <DataStream top="78%" delay={1.2} duration={12} />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-36 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28 lg:pt-44">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Live climate intelligence for Rwanda
          </div>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Agricultural Intelligence for a{" "}
            <span className="text-primary">Climate-Resilient</span> Rwanda
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Transform climate uncertainty into confident farming decisions using
            AI-powered predictions, localized weather intelligence, and
            actionable recommendations.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="/signup">
              <Button
                size="lg"
                className="group"
              >
                Explore Platform
                <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
            >
              <Play className="mr-1 h-4 w-4 fill-current" />
              Watch Demo
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Satellite className="h-4 w-4 text-primary" />
              Satellite-powered
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-sky" />
              Real-time monitoring
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="glass-strong relative rounded-3xl p-5 shadow-2xl shadow-forest/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Activity className="h-4 w-4 text-primary" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Eastern Province
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Live · Updated 2m ago
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                Optimal
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-secondary/60 p-3"
                >
                  <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                    {m.label}
                  </p>
                  <p className={`mt-1 text-xl font-bold ${m.tone}`}>{m.value}</p>
                  <p className="text-[10px] text-muted-foreground">{m.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-2xl bg-secondary/60 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-foreground">
                  Crop Health Index
                </p>
                <p className="text-xs font-semibold text-primary">94%</p>
              </div>
              <svg viewBox="0 0 320 90" className="mt-3 h-20 w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 70 L40 60 L80 64 L120 44 L160 50 L200 30 L240 36 L280 18 L320 24 L320 90 L0 90 Z"
                  fill="url(#heroFill)"
                />
                <path
                  d="M0 70 L40 60 L80 64 L120 44 L160 50 L200 30 L240 36 L280 18 L320 24"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-2xl bg-forest p-3.5 text-forest-foreground">
              <Sprout className="h-5 w-5 shrink-0 text-harvest" />
              <p className="text-xs leading-snug">
                <span className="font-semibold">AI recommendation:</span> Optimal
                window to plant maize opens in 4 days.
              </p>
            </div>
          </div>

          <div className="glass animate-float-slow absolute -left-6 -top-5 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 shadow-xl sm:flex">
            <CloudRain className="h-4 w-4 text-sky" />
            <div>
              <p className="text-[10px] text-muted-foreground">Rainfall</p>
              <p className="text-xs font-bold text-foreground">High likelihood</p>
            </div>
          </div>

          <div className="glass animate-float-medium absolute -right-4 bottom-20 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 shadow-xl sm:flex">
            <ShieldAlert className="h-4 w-4 text-harvest" />
            <div>
              <p className="text-[10px] text-muted-foreground">Drought risk</p>
              <p className="text-xs font-bold text-foreground">Minimal</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
