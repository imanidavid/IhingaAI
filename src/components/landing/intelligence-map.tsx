import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CloudRain, Droplets, Wheat, Flame, Activity } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";
import { cn } from "@/lib/utils";

type LayerId = "drought" | "flood" | "rainfall" | "yield";

const layers: {
  id: LayerId;
  label: string;
  icon: typeof CloudRain;
  color: string;
  dot: string;
}[] = [
  { id: "rainfall", label: "Rainfall Forecast", icon: CloudRain, color: "text-sky", dot: "var(--sky)" },
  { id: "drought", label: "Drought Zones", icon: Flame, color: "text-harvest", dot: "var(--harvest)" },
  { id: "flood", label: "Flood Risk", icon: Droplets, color: "text-sky", dot: "var(--sky)" },
  { id: "yield", label: "Crop Performance", icon: Wheat, color: "text-primary", dot: "var(--primary)" },
];

type Point = {
  id: string;
  name: string;
  layer: LayerId;
  x: number;
  y: number;
  value: string;
  status: string;
};

const points: Point[] = [
  { id: "p1", name: "Eastern Province", layer: "drought", x: 74, y: 48, value: "Moderate risk", status: "Monitor irrigation" },
  { id: "p2", name: "Bugesera", layer: "drought", x: 60, y: 66, value: "Elevated risk", status: "Drought watch active" },
  { id: "p3", name: "Northern Province", layer: "rainfall", x: 44, y: 22, value: "58mm / week", status: "Above average" },
  { id: "p4", name: "Western Province", layer: "rainfall", x: 20, y: 44, value: "46mm / week", status: "Optimal" },
  { id: "p5", name: "Nyabarongo Basin", layer: "flood", x: 40, y: 56, value: "High risk", status: "Flood alert" },
  { id: "p6", name: "Lake Kivu Shore", layer: "flood", x: 12, y: 58, value: "Low risk", status: "Stable" },
  { id: "p7", name: "Southern Province", layer: "yield", x: 38, y: 76, value: "+14% yield", status: "Strong maize season" },
  { id: "p8", name: "Musanze Highlands", layer: "yield", x: 40, y: 16, value: "+9% yield", status: "Healthy potato crop" },
  { id: "p9", name: "Kayonza", layer: "rainfall", x: 80, y: 38, value: "38mm / week", status: "Below average" },
  { id: "p10", name: "Huye", layer: "yield", x: 30, y: 82, value: "+11% yield", status: "Coffee thriving" },
];

export function IntelligenceMap() {
  const [active, setActive] = useState<LayerId[]>(["rainfall", "drought", "flood", "yield"]);
  const [hovered, setHovered] = useState<Point | null>(null);

  const toggle = (id: LayerId) =>
    setActive((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id],
    );

  const visible = points.filter((p) => active.includes(p.layer));

  return (
    <section id="map" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Rwanda intelligence map
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            See the whole country, in real time
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Explore live climate and agricultural signals across every province.
            Toggle layers and hover the glowing nodes to inspect each region.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-6 lg:grid-cols-[260px_1fr]">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Data Layers
              </p>
              {layers.map((l) => {
                const on = active.includes(l.id);
                return (
                  <button
                    key={l.id}
                    onClick={() => toggle(l.id)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all",
                      on
                        ? "border-primary/30 bg-card shadow-sm"
                        : "border-border bg-secondary/40 opacity-60 hover:opacity-100",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <l.icon className={cn("h-5 w-5", l.color)} />
                      <span className="text-sm font-medium text-foreground">
                        {l.label}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "flex h-5 w-9 items-center rounded-full p-0.5 transition-colors",
                        on ? "bg-primary" : "bg-border",
                      )}
                    >
                      <span
                        className={cn(
                          "h-4 w-4 rounded-full bg-card shadow-sm transition-transform",
                          on && "translate-x-4",
                        )}
                      />
                    </span>
                  </button>
                );
              })}

              <div className="mt-2 rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center gap-2 text-primary">
                  <Activity className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Live feed
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {visible.length} active monitoring nodes across 5 provinces.
                </p>
              </div>
            </div>

            <div className="glass-strong relative aspect-[4/3] overflow-hidden rounded-3xl p-2 shadow-2xl shadow-forest/10 sm:aspect-[16/10]">
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-ivory">
                <img
                  src="/rwanda-map.png"
                  alt="Topographic intelligence map of Rwanda"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/10 to-transparent" />

                {visible.map((p) => {
                  const layer = layers.find((l) => l.id === p.layer)!;
                  return (
                    <button
                      key={p.id}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${p.x}%`, top: `${p.y}%` }}
                      onMouseEnter={() => setHovered(p)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(p)}
                      onBlur={() => setHovered(null)}
                      aria-label={`${p.name}: ${p.value}`}
                    >
                      <span
                        className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{
                          backgroundColor: layer.dot,
                          animation: "pulse-ring 2.4s ease-out infinite",
                        }}
                      />
                      <span
                        className="relative block h-3.5 w-3.5 rounded-full ring-2 ring-card"
                        style={{ backgroundColor: layer.dot }}
                      />
                    </button>
                  );
                })}

                <AnimatePresence>
                  {hovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      className="glass-strong pointer-events-none absolute z-20 w-48 -translate-x-1/2 rounded-2xl p-3.5 shadow-xl"
                      style={{
                        left: `${Math.min(Math.max(hovered.x, 18), 82)}%`,
                        top: `calc(${hovered.y}% - 16px)`,
                        transform: "translate(-50%, -100%)",
                      }}
                    >
                      <p className="text-sm font-semibold text-foreground">
                        {hovered.name}
                      </p>
                      <p className="mt-0.5 text-lg font-bold text-primary">
                        {hovered.value}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {hovered.status}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="glass absolute bottom-3 left-3 hidden flex-wrap gap-x-4 gap-y-1.5 rounded-xl px-3 py-2 sm:flex">
                  {layers
                    .filter((l) => active.includes(l.id))
                    .map((l) => (
                      <span key={l.id} className="flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: l.dot }}
                        />
                        <span className="text-[11px] font-medium text-foreground">
                          {l.label}
                        </span>
                      </span>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
