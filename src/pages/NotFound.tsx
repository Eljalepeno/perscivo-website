import { SEO } from "@/components/layout/SEO";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found — Perscivo" description="This page doesn't exist." path="/404" noindex />
      <Section className="min-h-[70vh] flex flex-col items-start justify-center">
        <p className="eyebrow mb-4">404</p>
        <h1 className="text-display-lg font-semibold text-text">Nothing here.</h1>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
          The page you're looking for doesn't exist, or the link's out of date.
        </p>
        <ButtonLink to="/" className="mt-8">
          Back to home
        </ButtonLink>
      </Section>
    </>
  );
}
