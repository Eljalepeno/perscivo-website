import { SEO } from "@/components/layout/SEO";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { siteConfig } from "@/config/site.config";

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service — Perscivo"
        description="The terms that govern your use of Perscivo."
        path="/terms"
      />
      <LegalLayout title="Terms of Service" effectiveDate="[INSERT DATE]">
        <h2>Agreement</h2>
        <p>
          These Terms govern your access to and use of Perscivo's iPhone app and web
          application (together, the "Service"). By creating an account or using the Service,
          you agree to these Terms.
        </p>

        <h2>What Perscivo is — and isn't</h2>
        <p>
          Perscivo is a decision-support tool. It helps you organize evidence, identify
          patterns, and review explainable, confidence-rated recommendations related to
          relationship decisions you are already navigating.
        </p>
        <p>
          <strong>Perscivo is not:</strong> a dating app, a matchmaking service, a
          verification or background-check service, a licensed therapist, counselor, or
          relationship coach, or a substitute for professional advice. Perscivo does not
          match, introduce, or connect you with any other person, and does not verify the
          identity, intentions, or claims of anyone you write about.
        </p>
        <p>
          Recommendations are generated from the evidence you provide and are not
          predictions or guarantees about another person's future behavior. Decisions you
          make based on Perscivo's output are yours alone.
        </p>

        <h2>Eligibility</h2>
        <p>You must be at least 18 years old to use Perscivo.</p>

        <h2>Trial and subscription</h2>
        <ul>
          <li>
            New accounts receive a {siteConfig.pricing.trialHours}-hour free trial with full
            product access. A payment method is required to start the trial.
          </li>
          <li>
            After the trial ends, the Service continues at ${siteConfig.pricing.monthlyPrice}
            /month unless you cancel before the trial ends.
          </li>
          <li>Subscriptions renew automatically each month until cancelled.</li>
          <li>
            You can cancel anytime from the app, the web app account settings, or by
            contacting <a href={`mailto:${siteConfig.links.contactEmail}`}>{siteConfig.links.contactEmail}</a>.
            Cancelling stops future charges; it does not refund the current billing period
            unless required by law or app store policy.
          </li>
          <li>
            Purchases made through the iPhone app are billed via the Apple App Store and
            subject to Apple's terms and refund policies.
          </li>
          {siteConfig.foundingMember.enabled && (
            <li>
              Accounts that subscribe during the Founding Member launch period retain their
              subscribed price for as long as the subscription remains active without a
              lapse, even if the standard price later increases for new subscribers.
            </li>
          )}
        </ul>

        <h2>Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use the Service to harass, stalk, or surveil another person without their knowledge in a way that violates applicable law.</li>
          <li>Upload content you don't have the right to share, or that violates another person's privacy rights.</li>
          <li>Attempt to reverse-engineer, scrape, or misuse the Service or its underlying models.</li>
          <li>Use the Service for any unlawful purpose.</li>
        </ul>
        <p>
          You are responsible for the content you submit and for complying with applicable
          law regarding any other individual you write about, including any recording or
          data-privacy laws in your jurisdiction.
        </p>

        <h2>Your content</h2>
        <p>
          You retain ownership of the content you submit. You grant Perscivo a license to
          process that content solely to provide the Service to you, as described in our{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>

        <h2>Intellectual property</h2>
        <p>
          Perscivo, its logo, and the Service's underlying software are owned by Perscivo or
          its licensors. These Terms don't grant you any rights to our trademarks or brand
          assets.
        </p>

        <h2>Disclaimers</h2>
        <p>
          The Service is provided "as is." Perscivo does not guarantee that its analysis or
          recommendations are accurate, complete, or will lead to any particular outcome. The
          Service does not provide medical, legal, financial, or mental-health advice.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, Perscivo will not be liable for indirect,
          incidental, special, or consequential damages, or for decisions made based on
          output from the Service. [Jurisdiction-specific liability cap and carve-outs —
          confirm with counsel.]
        </p>

        <h2>Termination</h2>
        <p>
          You may stop using the Service and delete your account at any time. We may suspend
          or terminate accounts that violate these Terms.
        </p>

        <h2>Governing law</h2>
        <p>[INSERT governing law and dispute-resolution / arbitration clause.]</p>

        <h2>Changes to these Terms</h2>
        <p>
          We may update these Terms from time to time. Material changes will be notified in
          the app or by email before they take effect.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these Terms: <a href={`mailto:${siteConfig.links.contactEmail}`}>{siteConfig.links.contactEmail}</a>
        </p>
      </LegalLayout>
    </>
  );
}
