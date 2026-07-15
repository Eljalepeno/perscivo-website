import { Section, Eyebrow } from "@/components/ui/Section";

const steps = [
  {
    n: "01",
    title: "Add what you have",
    body: "A profile. A conversation. A few photos. You bring what's real — that's all it takes.",
  },
  {
    n: "02",
    title: "Perscivo reads it",
    body: "Specific observations, not a summary. What's actually there, stated plainly.",
  },
  {
    n: "03",
    title: "Observations become a pattern",
    body: "Weighed, combined, and rated for confidence — so you know how much to trust it.",
  },
  {
    n: "04",
    title: "You get a brief",
    body: "The answer to the question you're actually asking. Evidence shown, nothing hidden.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" bordered>
      <Eyebrow>How it works</Eyebrow>
      <h2 className="text-display-md font-semibold text-text max-w-xl text-balance">
        From scattered evidence to an answer you can trust.
      </h2>

      <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.n} className="relative">
            <span className="font-mono text-sm text-accent-bright">{s.n}</span>
            <h3 className="mt-3 text-[17px] font-medium text-text">{s.title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden md:block absolute top-2 -right-5 h-px w-10 bg-border"
              />
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
