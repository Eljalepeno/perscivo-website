import { useEffect, useRef } from "react";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site.config";
import { track } from "@/lib/analytics";

const included = [
  "Unlimited Decision Briefs",
  "Unlimited Profile & Conversation Intelligence",
  "Unlimited Message Assistant",
  "Photo Ranking & Profile Optimization",
  "Web app + iPhone app, same account",
];

function Check() {
  return (
    <svg
      className="mt-1 h-3.5 w-3.5 shrink-0 text-accent-bright"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 7.2L5.4 10L11.5 3.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          track("PRICING_VIEWED", {});
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="pricing" bordered>
      <div ref={sectionRef} />
      <Eyebrow>Pricing</Eyebrow>
      <h2 className="text-display-md font-semibold text-text max-w-xl text-balance">
        One plan. No tiers to compare.
      </h2>

      <div className="mt-12 grid gap-8 md:grid-cols-[1fr_1px_1fr] md:gap-0">
        <div className="md:pr-14">
          <p className="eyebrow !text-signal-high mb-2">
            Free for {siteConfig.pricing.trialHours} hours
          </p>
          <p className="text-[15px] leading-relaxed text-muted max-w-sm">
            The complete Perscivo experience — real analyses, full confidence scoring, full
            explanations. Not a stripped-down demo.
          </p>

          <ul className="mt-6 flex flex-col gap-2.5">
            {siteConfig.trialLimits.map((item) => (
              <li
                key={item.feature}
                className="flex items-baseline justify-between gap-4 text-[13.5px] text-muted"
              >
                <span>{item.feature}</span>
                <span className="font-mono text-[12px] text-text whitespace-nowrap">
                  {item.limit}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-muted">
            A card is required to start the trial.{" "}
            {siteConfig.pricing.cancelAnytimeCopy.toLowerCase()} to avoid the first charge.
          </p>
        </div>

        <div className="hidden md:block bg-border" />

        <div className="md:pl-14">
          {siteConfig.foundingMember.enabled && (
            <div className="mb-5 inline-flex items-center gap-2 rounded-pill border border-accent/40 bg-accent/[0.08] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" />
              <span className="font-mono text-[11px] uppercase tracking-wide text-accent-bright">
                {siteConfig.foundingMember.headline}
              </span>
            </div>
          )}

          <div className="flex items-baseline gap-1.5">
            <span className="text-display-lg font-semibold text-text">
              ${siteConfig.pricing.monthlyPrice}
            </span>
            <span className="text-muted">/month</span>
          </div>
          <p className="mt-2 font-mono text-[12px] text-muted">
            Auto-renews after your trial · {siteConfig.pricing.cancelAnytimeCopy}
          </p>

          {siteConfig.foundingMember.enabled && (
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
              {siteConfig.foundingMember.body}
            </p>
          )}

          <ul className="mt-7 flex flex-col gap-3">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-muted">
                <Check />
                {item}
              </li>
            ))}
          </ul>

          <ButtonLink
            to="/sign-in"
            size="lg"
            className="mt-8 w-full sm:w-auto"
            onClick={() => track("TRIAL_CTA_CLICK", { location: "pricing" })}
          >
            Start Your {siteConfig.pricing.trialHours}-Hour Trial
          </ButtonLink>
          <p className="mt-3 text-[12px] text-muted">
            Card required · ${siteConfig.pricing.monthlyPrice}/month after, unless canceled
          </p>
        </div>
      </div>
    </Section>
  );
}
