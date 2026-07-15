import type { PropsWithChildren } from "react";
import { Section } from "@/components/ui/Section";

interface LegalLayoutProps {
  title: string;
  effectiveDate: string;
}

export function LegalLayout({
  title,
  effectiveDate,
  children,
}: PropsWithChildren<LegalLayoutProps>) {
  return (
    <Section className="pt-16 md:pt-20">
      <div className="max-w-2xl">
        <h1 className="text-display-lg font-semibold text-text">{title}</h1>
        <p className="mt-3 font-mono text-[12px] text-muted">Effective date: {effectiveDate}</p>

        <div className="mt-4 rounded-card border border-signal-medium/30 bg-signal-medium/[0.06] px-5 py-4">
          <p className="text-[13px] leading-relaxed text-muted">
            <span className="font-medium text-text">Draft placeholder.</span> This page is
            written to be complete and specific to Perscivo's actual product and business
            model, but it has not been reviewed by an attorney. Have it reviewed before
            publishing live, particularly the governing-law, arbitration, and liability
            sections, which need jurisdiction-specific decisions.
          </p>
        </div>

        <div className="legal-prose mt-10">{children}</div>
      </div>
    </Section>
  );
}
