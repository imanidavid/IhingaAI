import { Quote } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const testimonials = [
  {
    quote:
      "For the first time, I know when the rains are coming. I planted at the right moment and my harvest was the best in years.",
    name: "Jean-Paul U.",
    role: "Smallholder Farmer",
    initials: "JU",
  },
  {
    quote:
      "IHINGA AI lets our cooperative plan together. We coordinate planting and protect each other from losses.",
    name: "Aline M.",
    role: "Cooperative Lead",
    initials: "AM",
  },
  {
    quote:
      "The localized forecasts are remarkably accurate. This is the decision-support layer Rwandan agriculture has needed.",
    name: "Dr. Eric N.",
    role: "Agricultural Researcher",
    initials: "EN",
  },
  {
    quote:
      "We use the risk maps to direct support exactly where farmers need it most, before a crisis hits.",
    name: "Grace K.",
    role: "NGO Program Director",
    initials: "GK",
  },
  {
    quote:
      "A vital tool for national food security planning. The nationwide visibility is unmatched.",
    name: "Ministry Official",
    role: "Government Institution",
    initials: "GI",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative bg-card/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Trusted across the ecosystem
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            From the field to the ministry
          </h2>
        </Reveal>

        <div className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08}>
              <figure className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <Quote className="h-6 w-6 text-primary/40" />
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">
                      {t.name}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {t.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
