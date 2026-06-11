import { motion } from "motion/react";
import {
  Satellite,
  BarChart3,
  BrainCircuit,
  ShieldAlert,
  Lightbulb,
} from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const steps = [
  {
    icon: Satellite,
    title: "Satellite Data",
    body: "High-resolution earth observation captures land, moisture, and vegetation.",
  },
  {
    icon: BarChart3,
    title: "Climate Analytics",
    body: "Decades of weather and soil signals are processed into living models.",
  },
  {
    icon: BrainCircuit,
    title: "AI Prediction Engine",
    body: "Machine learning forecasts rainfall, drought, and growing conditions.",
  },
  {
    icon: ShieldAlert,
    title: "Risk Assessment",
    body: "Localized risk scores flag threats before they reach the field.",
  },
  {
    icon: Lightbulb,
    title: "Smart Recommendations",
    body: "Clear, timely actions delivered to farmers and cooperatives.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-forest py-24 text-forest-foreground sm:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-harvest">
            How it works
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            From orbit to the field
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-forest-foreground/70">
            A continuous intelligence pipeline that turns raw planetary data into
            decisions a farmer can act on today.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
              className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-harvest text-harvest-foreground">
                <s.icon className="h-5 w-5" />
              </div>
              <span className="absolute right-5 top-5 text-xs font-bold text-forest-foreground/30">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-foreground/70">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
