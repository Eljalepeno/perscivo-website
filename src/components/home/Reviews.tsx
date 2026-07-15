import { Section, Eyebrow } from "@/components/ui/Section";
import { siteConfig } from "@/config/site.config";

export function Reviews() {
  return (
    <Section bordered>
      <Eyebrow>What people say</Eyebrow>
      <h2 className="text-display-md font-semibold text-text max-w-xl text-balance">
        Early reads from the trial.
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {siteConfig.testimonials.map((t) => (
          <figure
            key={t.name + t.quote.slice(0, 12)}
            className="rounded-card border border-border bg-surface p-6"
          >
            <blockquote className="text-[15px] leading-relaxed text-text">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-5 font-mono text-[12px] text-muted">
              {t.name} · {t.role}
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="mt-6 font-mono text-[11px] text-muted">
        Placeholder quotes — replace with permissioned testimonials in src/config/site.config.ts
        before launch.
      </p>
    </Section>
  );
}
