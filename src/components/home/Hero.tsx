import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { DecisionBriefCard } from "@/components/home/DecisionBriefCard";
import { siteConfig } from "@/config/site.config";
import { track } from "@/lib/analytics";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid-fade">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(94,124,255,0.16)_0%,rgba(13,15,18,0)_70%)]"
      />
      <Container className="relative pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="grid items-center gap-16 md:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-rise">
            <p className="eyebrow mb-5">{siteConfig.product.tagline.toUpperCase()}</p>
            <h1 className="text-display-xl font-semibold text-text text-balance">
              See what you're missing before you decide.
            </h1>
            <p className="mt-5 max-w-[480px] text-lg leading-relaxed text-accent-bright font-medium">
              Because instincts deserve evidence.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink
                to="/sign-in"
                size="lg"
                onClick={() => track("TRIAL_CTA_CLICK", { location: "hero" })}
              >
                Start Your {siteConfig.pricing.trialHours}-Hour Trial
              </ButtonLink>
              <ButtonLink
                to="/sign-in"
                variant="secondary"
                size="lg"
                onClick={() => track("WEB_APP_CTA_CLICK", { location: "hero" })}
              >
                Use {siteConfig.product.name} on the Web
              </ButtonLink>
            </div>

            <p className="mt-5 font-mono text-[12px] text-muted">
              Free for {siteConfig.pricing.trialHours} hours · Card required · $
              {siteConfig.pricing.monthlyPrice}/mo after, unless canceled
            </p>
            <p className="mt-2 text-[13px] text-muted">
              Not dating. Not matchmaking. Not therapy. Evidence—not guesswork.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <DecisionBriefCard />
          </div>
        </div>
      </Container>
    </section>
  );
}
