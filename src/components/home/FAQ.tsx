import { useState } from "react";
import { Section, Eyebrow } from "@/components/ui/Section";
import { siteConfig } from "@/config/site.config";
import { track } from "@/lib/analytics";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    const next = openIndex === i ? null : i;
    setOpenIndex(next);
    if (next !== null) {
      track("FAQ_ITEM_TOGGLED", { question: siteConfig.faq[i].question });
    }
  };

  return (
    <Section id="faq" bordered>
      <Eyebrow>FAQ</Eyebrow>
      <h2 className="text-display-md font-semibold text-text max-w-xl text-balance">
        Questions worth answering directly.
      </h2>

      <div className="mt-12 divide-y divide-border border-t border-border">
        {siteConfig.faq.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.question}>
              <button
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
              >
                <span className="text-[15.5px] font-medium text-text">{item.question}</span>
                <span
                  className={`shrink-0 font-mono text-lg text-muted transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              <div
                id={`faq-panel-${i}`}
                className={`grid overflow-hidden transition-all duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="min-h-0">
                  <p className="max-w-2xl text-[14.5px] leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
