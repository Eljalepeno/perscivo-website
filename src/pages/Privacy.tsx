import { SEO } from "@/components/layout/SEO";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { siteConfig } from "@/config/site.config";

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy — Perscivo"
        description="How Perscivo collects, uses, and protects your information."
        path="/privacy"
      />
      <LegalLayout title="Privacy Policy" effectiveDate="[INSERT DATE]">
        <h2>Overview</h2>
        <p>
          Perscivo ("Perscivo," "we," "us") provides a decision-support product for
          relationship decisions, available as an iPhone app and a web application. This
          policy explains what information we collect, how we use it, and the choices you
          have. Perscivo is not a dating app, matchmaking service, verification service,
          therapist, or relationship coach, and this policy should be read with that in mind.
        </p>

        <h2>Information you provide to us</h2>
        <ul>
          <li>Account information: name, email address, and authentication credentials.</li>
          <li>
            Content you add for analysis: profile text, conversation/message text, and photos
            you upload for Profile Intelligence, Conversation Intelligence, Photo Ranking, or
            related features.
          </li>
          <li>Billing information, processed by our payment provider (we do not store full card numbers).</li>
          <li>Anything you send us directly, such as support or contact requests.</li>
        </ul>

        <h2>Information collected automatically</h2>
        <ul>
          <li>Device and usage data (app version, device type, crash logs, feature usage).</li>
          <li>Analytics data used to understand product usage in aggregate.</li>
        </ul>

        <h2>How your content is analyzed</h2>
        <p>
          Text and photos you submit are processed — including by third-party AI providers
          under contract — to generate the observations, patterns, confidence levels, and
          recommendations Perscivo shows you. Photo analysis for Photo Ranking and profile
          features is performed per-request and is not used to build a persistent biometric
          profile, and we do not perform cross-user facial matching or maintain a searchable
          photo/biometric database.
        </p>

        <h2>How we use information</h2>
        <ul>
          <li>To provide, maintain, and improve the product.</li>
          <li>To generate the analysis, briefs, and recommendations you request.</li>
          <li>To process billing and manage your trial and subscription.</li>
          <li>To communicate with you about your account or in response to a request.</li>
          <li>To detect, investigate, and prevent misuse, fraud, or security issues.</li>
        </ul>

        <h2>What we don't do</h2>
        <ul>
          <li>We do not sell your personal information to third parties.</li>
          <li>We do not use your content to match, introduce, or connect you with other users — Perscivo has no other-user matching function.</li>
          <li>We do not share the content of your profiles, conversations, or photos with other Perscivo users.</li>
        </ul>

        <h2>Data retention and deletion</h2>
        <p>
          We retain your account and content for as long as your account is active, plus a
          limited period after deletion for backup and legal-compliance purposes. You can
          delete your account, and the content associated with it, from within the app at any
          time. Account deletion removes your profiles, conversation analysis, and uploaded
          photos from active systems.
        </p>

        <h2>Your rights and choices</h2>
        <p>
          Depending on where you live, you may have rights to access, correct, export, or
          delete your personal information, and to object to or restrict certain processing.
          To exercise these rights, contact us at{" "}
          <a href={`mailto:${siteConfig.links.contactEmail}`}>{siteConfig.links.contactEmail}</a>.
        </p>

        <h2>Children</h2>
        <p>
          Perscivo is not directed to, and is not intended for use by, anyone under 18. We do
          not knowingly collect information from children.
        </p>

        <h2>Security</h2>
        <p>
          We use industry-standard technical and organizational measures to protect your
          information. No system is perfectly secure, and we cannot guarantee absolute
          security.
        </p>

        <h2>International transfers</h2>
        <p>
          Your information may be processed in countries other than the one you live in.
          Where required, we use appropriate safeguards for these transfers.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. Material changes will be notified in
          the app or by email before they take effect.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy: <a href={`mailto:${siteConfig.links.contactEmail}`}>{siteConfig.links.contactEmail}</a>
        </p>
      </LegalLayout>
    </>
  );
}
