import { Section, Eyebrow } from "@/components/ui/Section";

const problems = [
  {
    title: "The evidence is scattered",
    body: "Weeks of messages, a profile, plans kept and broken — never read as one story.",
  },
  {
    title: "Instinct doesn't show its work",
    body: "A gut feeling might be right. It just can't tell you why, or how sure to be.",
  },
  {
    title: "Re-reading isn't reasoning",
    body: "Reading the same message five times changes your mood. Not your information.",
  },
];

export function Problem() {
  return (
    <Section bordered>
      <div className="max-w-2xl">
        <Eyebrow>Sound familiar?</Eyebrow>
        <h2 className="text-display-md font-semibold text-text text-balance">
          You're not bad at reading people. You're reading them at 1am, from memory, alone.
        </h2>
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {problems.map((p) => (
          <div key={p.title}>
            <h3 className="text-[17px] font-medium text-text">{p.title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
