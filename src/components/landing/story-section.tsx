import { motion } from "motion/react";
import { CloudLightning, Workflow, TrendingUp, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const stages = [
  {
    tag: "The Challenge",
    icon: CloudLightning,
    title: "Climate has become unpredictable",
    body: "Farmers face erratic rainfall, droughts, floods, and shifting seasons — making every planting decision a gamble.",
    accent: "text-harvest",
    ring: "bg-harvest/10",
  },
  {
    tag: "The Transformation",
    icon: Workflow,
    title: "Complexity becomes clarity",
    body: "IHINGA AI converts dense environmental and satellite data into simple, localized, actionable decisions in seconds.",
    accent: "text-sky",
    ring: "bg-sky/10",
  },
  {
    tag: "The Outcome",
    icon: TrendingUp,
    title: "Resilient, productive farms",
    body: "Smarter planning, reduced losses, and improved yields — building a climate-resilient agricultural future.",
    accent: "text-primary",
    ring: "bg-primary/10",
  },
];

export function StorySection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            From uncertainty to confidence
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            A new story for every harvest
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
          <div className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-harvest/40 via-sky/40 to-primary/40 lg:block" />

          {stages.map((s, i) => (
            <motion.div
              key={s.tag}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              className="relative"
            >
              <div className="glass-strong group h-full rounded-3xl p-7 shadow-lg shadow-forest/5 transition-transform duration-300 hover:-translate-y-1.5">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${s.ring}`}
                >
                  <s.icon className={`h-6 w-6 ${s.accent}`} />
                </div>
                <p
                  className={`mt-6 text-xs font-semibold uppercase tracking-wider ${s.accent}`}
                >
                  {s.tag}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </div>

              {i < stages.length - 1 && (
                <div className="absolute -right-3 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-card shadow-md lg:flex">
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
