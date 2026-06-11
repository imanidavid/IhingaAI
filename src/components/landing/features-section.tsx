import { motion } from "motion/react";
import {
  CloudRain,
  MapPinned,
  Sprout,
  Wheat,
  Satellite,
  BellRing,
  Users,
  Compass,
} from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const features = [
  {
    icon: CloudRain,
    title: "Climate Risk Prediction",
    body: "Anticipate droughts, floods, and heat stress with probabilistic, location-aware forecasts.",
  },
  {
    icon: MapPinned,
    title: "Localized Weather Intelligence",
    body: "Hyper-local rainfall and temperature insights down to the district and cooperative level.",
  },
  {
    icon: Wheat,
    title: "Yield Forecasting",
    body: "Project seasonal output and plan ahead with AI-driven yield estimates.",
  },
  {
    icon: Sprout,
    title: "Crop Recommendation Engine",
    body: "Match the right crop and planting window to your land and the season ahead.",
  },
  {
    icon: Satellite,
    title: "Satellite Monitoring",
    body: "Continuous earth observation tracks vegetation health and soil moisture.",
  },
  {
    icon: BellRing,
    title: "Smart Alerts & Notifications",
    body: "Timely warnings sent before extreme weather threatens your harvest.",
  },
  {
    icon: Users,
    title: "Cooperative Analytics",
    body: "Aggregate insights that help cooperatives plan, pool, and protect together.",
  },
  {
    icon: Compass,
    title: "Agricultural Decision Support",
    body: "A single intelligent layer guiding every decision from seed to harvest.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            The platform
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Everything you need to farm with confidence
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            A complete decision-support system built for the realities of
            Rwandan agriculture.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="relative mt-5 text-base font-semibold text-foreground">
                {f.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
