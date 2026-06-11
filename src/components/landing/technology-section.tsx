import { motion } from "motion/react";
import {
  BrainCircuit,
  Cpu,
  Map,
  Satellite,
  LineChart,
  CloudSun,
} from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const tech = [
  { icon: BrainCircuit, title: "Artificial Intelligence", body: "Decisions you can trust, learned from millions of data signals." },
  { icon: Cpu, title: "Machine Learning", body: "Models that improve with every season and every field." },
  { icon: Map, title: "GIS Analytics", body: "Spatial intelligence mapped to every district and cooperative." },
  { icon: Satellite, title: "Satellite Monitoring", body: "A constant view of the land from above the clouds." },
  { icon: LineChart, title: "Predictive Modeling", body: "Forecasts that look weeks ahead, not days behind." },
  { icon: CloudSun, title: "Climate Intelligence", body: "Weather and climate woven into one living system." },
];

export function TechnologySection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            The technology
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Frontier science, made simple
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            World-class intelligence working quietly behind a clear, trustworthy
            experience.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tech.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="glass group rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <t.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {t.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
