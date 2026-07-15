import { useState } from "react";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Logomark } from "@/components/layout/Logomark";
import { siteConfig } from "@/config/site.config";
import { track } from "@/lib/analytics";
import type { ScreenshotAsset } from "@/types";

function PhoneFrame({ shot }: { shot: ScreenshotAsset }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="shrink-0 w-[240px] snap-center">
      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[28px] border border-border bg-surface shadow-card">
        {!failed ? (
          <img
            src={shot.src}
            alt={shot.alt}
            loading="lazy"
            onLoad={() => track("SCREENSHOT_VIEWED", { id: shot.id })}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(80%_60%_at_50%_20%,rgba(94,124,255,0.14)_0%,rgba(21,24,29,0)_70%)] px-6 text-center">
            <Logomark className="h-6 w-6 opacity-70" />
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
              Asset pending
            </p>
            <p className="text-[13px] leading-snug text-muted">{shot.caption}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-[13px] leading-snug text-muted">{shot.caption}</figcaption>
    </figure>
  );
}

export function Screenshots() {
  return (
    <Section bordered containerClassName="!max-w-none px-0 md:px-0">
      <div className="mx-auto w-full max-w-container px-6 md:px-10">
        <Eyebrow>In the app</Eyebrow>
        <h2 className="text-display-md font-semibold text-text max-w-xl text-balance">
          What a decision brief actually looks like.
        </h2>
      </div>

      <div className="mt-12 flex gap-6 overflow-x-auto px-6 pb-4 snap-x snap-mandatory scrollbar-hide md:px-10">
        {siteConfig.screenshots.map((shot) => (
          <PhoneFrame key={shot.id} shot={shot} />
        ))}
      </div>
    </Section>
  );
}
