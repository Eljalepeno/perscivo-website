import { useState } from "react";
import { SEO } from "@/components/layout/SEO";
import { Section } from "@/components/ui/Section";
import { ButtonLink, Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site.config";
import { track } from "@/lib/analytics";

export default function SignIn() {
  const { launchMode } = siteConfig;

  return (
    <>
      <SEO
        title="Sign In — Perscivo"
        description="Sign in to Perscivo or start your free trial on the web app."
        path="/sign-in"
      />
      <Section className="min-h-[70vh] flex items-center">
        <div className="w-full max-w-md">
          <p className="eyebrow mb-4">{siteConfig.product.name}</p>
          <h1 className="text-display-lg font-semibold text-text text-balance">
            {launchMode === "live" ? "Sign in, or start fresh." : "Almost there."}
          </h1>

          {launchMode === "live" && (
            <>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Perscivo runs as a web app and an iPhone app, sharing the same account. Sign
                in to continue, or start a {siteConfig.pricing.trialHours}-hour trial to see
                it for yourself.
              </p>

              <div className="mt-6 rounded-card border border-border bg-surface px-5 py-4">
                <ul className="flex flex-col gap-2 text-[13px] text-muted">
                  <li>
                    <span className="text-text">{siteConfig.pricing.trialHours} hours</span> of
                    full access — real analyses, not a demo.
                  </li>
                  <li>
                    <span className="text-text">Card required</span> to start. You're not
                    charged unless the trial converts.
                  </li>
                  <li>
                    <span className="text-text">${siteConfig.pricing.monthlyPrice}/month</span>{" "}
                    after, unless you cancel first — one step, in the app.
                  </li>
                  {siteConfig.foundingMember.enabled && (
                    <li>
                      <span className="text-text">Founding Member pricing</span> locks in
                      today's rate for as long as you stay subscribed.
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink
                  href={siteConfig.links.webAppUrl}
                  external
                  size="lg"
                  onClick={() => track("SIGN_IN_CLICK", { location: "sign-in-page" })}
                >
                  Sign in to {siteConfig.product.name}
                </ButtonLink>
                <ButtonLink
                  href={siteConfig.links.webAppUrl}
                  external
                  variant="secondary"
                  size="lg"
                  onClick={() => track("TRIAL_CTA_CLICK", { location: "sign-in-page" })}
                >
                  Start Your {siteConfig.pricing.trialHours}-Hour Trial
                </ButtonLink>
                <ButtonLink
                  href={siteConfig.links.appStoreUrl}
                  external
                  variant="ghost"
                  className="mt-1"
                >
                  Or get the iPhone app →
                </ButtonLink>
              </div>
            </>
          )}

          {launchMode === "waitlist" && <WaitlistForm />}

          {launchMode === "coming-soon" && (
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              {siteConfig.product.name} isn't open yet. Check back soon, or follow along on{" "}
              {siteConfig.social[0]?.label ?? "social"}.
            </p>
          )}
        </div>
      </Section>
    </>
  );
}

function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Wire to your email provider / API route here.
    track("CONTACT_FORM_SUBMIT", { form: "waitlist" });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="mt-6 rounded-card border border-border bg-surface px-5 py-4 text-[15px] text-text">
        You're on the list — we'll email you when it's your turn.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        className="w-full flex-1 rounded-pill border border-border bg-surface px-5 py-3 text-[15px] text-text placeholder:text-muted focus-visible:border-accent"
      />
      <Button type="submit" size="lg">
        Join the waitlist
      </Button>
    </form>
  );
}
