import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site.config";
import { track } from "@/lib/analytics";

export function ClosingCTA() {
  return (
    <Section bordered className="py-16 md:py-20">
      <div className="flex flex-col items-start gap-6 rounded-card border border-border bg-surface px-8 py-10 md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <h2 className="text-display-md font-semibold text-text text-balance">
            Because instincts deserve evidence.
          </h2>
          <p className="mt-2 text-[15px] text-muted">
            {siteConfig.pricing.trialHours} hours, full access. Card required — first charge
            only if you don't cancel.
          </p>
        </div>
        <ButtonLink
          to="/sign-in"
          size="lg"
          className="w-full md:w-auto"
          onClick={() => track("TRIAL_CTA_CLICK", { location: "closing" })}
        >
          Start Your {siteConfig.pricing.trialHours}-Hour Trial
        </ButtonLink>
      </div>
    </Section>
  );
}
