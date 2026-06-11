import { Satellite, LineChart, BrainCircuit, Leaf, Compass } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const items = [
  { icon: Satellite, label: "Satellite Intelligence" },
  { icon: LineChart, label: "Climate Analytics" },
  { icon: BrainCircuit, label: "AI Prediction Models" },
  { icon: Leaf, label: "Agricultural Monitoring" },
  { icon: Compass, label: "Decision Support Systems" },
];

export function TrustSection() {
  return (
    <section className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Reveal>
          <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Powering climate-smart agriculture
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.06}>
              <div className="flex items-center justify-center gap-2.5 rounded-2xl px-3 py-4 text-center transition-colors hover:bg-secondary/60">
                <it.icon className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {it.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
