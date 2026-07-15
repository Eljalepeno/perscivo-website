import { Section, Eyebrow } from "@/components/ui/Section";
import { siteConfig } from "@/config/site.config";

export function Features() {
  return (
    <Section id="features" bordered>
      <Eyebrow>Features</Eyebrow>
      <h2 className="text-display-md font-semibold text-text max-w-xl text-balance">
        Every stage of the evidence, covered.
      </h2>

      <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {siteConfig.features.map((f) => (
          <div key={f.id} className="bg-surface px-7 py-8 transition-colors hover:bg-surface2">
            <p className="font-mono text-[11px] tracking-[0.14em] text-accent-bright">{f.tag}</p>
            <h3 className="mt-3 text-[17px] font-medium text-text">{f.title}</h3>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{f.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
