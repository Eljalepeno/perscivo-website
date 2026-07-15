import { Section, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { track } from "@/lib/analytics";

const rows = [
  {
    not: "A dating app",
    is: "You already have the connection. Perscivo doesn't find people for you.",
  },
  {
    not: "A matchmaking service",
    is: "No matching, no screening, no introductions. It's just you and the evidence.",
  },
  {
    not: "A verification service",
    is: "Perscivo doesn't confirm anyone's identity, background, or claims.",
  },
  {
    not: "A therapist or coach",
    is: "No licensed guidance, no counseling relationship. Evidence and analysis — not advice about you.",
  },
];

export function Differentiation() {
  return (
    <Section bordered>
      <div className="grid gap-14 md:grid-cols-2">
        <div>
          <Eyebrow>Why trust this</Eyebrow>
          <h2 className="text-display-md font-semibold text-text text-balance">
            Decision Intelligence is a category of its own.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
            The shorthand people reach for — "dating app," "matchmaker" — doesn't fit. Here's
            what Perscivo actually is.
          </p>
          <ButtonLink
            to="/sign-in"
            variant="secondary"
            className="mt-8"
            onClick={() => track("TRIAL_CTA_CLICK", { location: "differentiation" })}
          >
            See it on your own evidence
          </ButtonLink>
        </div>

        <dl className="flex flex-col divide-y divide-border border-t border-border">
          {rows.map((r) => (
            <div key={r.not} className="py-5 first:pt-0">
              <dt className="flex items-center gap-2 text-[15px] font-medium text-text">
                <span className="font-mono text-[12px] text-signal-low">NOT</span>
                {r.not}
              </dt>
              <dd className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{r.is}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
