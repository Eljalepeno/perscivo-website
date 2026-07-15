import type { SiteConfig } from "@/types";

/**
 * SINGLE SOURCE OF TRUTH for editable site content.
 * Change copy, pricing, links, testimonials, and screenshots here —
 * no need to touch component code for routine updates.
 *
 * Values prefixed with import.meta.env come from .env (see .env.example).
 * Falls back to the literal below if the env var isn't set, so the site
 * still builds cleanly with no .env file present.
 */
export const siteConfig: SiteConfig = {
  // "live"        -> normal site, trial CTAs active
  // "waitlist"    -> CTAs collect an email instead of linking to signup
  // "coming-soon" -> hero shows a coming-soon message, most CTAs disabled
  launchMode: (import.meta.env.VITE_LAUNCH_MODE as SiteConfig["launchMode"]) || "live",

  product: {
    name: "Perscivo",
    tagline: "Decision Intelligence for Relationships",
    category: "Decision Intelligence",
  },

  pricing: {
    trialHours: 24,
    monthlyPrice: 39,
    currency: "USD",
    cancelAnytimeCopy: "Cancel anytime before your trial ends",
    cardRequired: true,
  },

  // What's included during the 24-hour trial. Full capability, bounded quantity —
  // the trial should feel like the real product, not a stripped-down demo.
  trialLimits: [
    { feature: "Profile Intelligence analysis", limit: "1 complete analysis" },
    { feature: "Conversation Intelligence analysis", limit: "1 complete analysis" },
    { feature: "Photo Ranking session", limit: "1 complete session" },
    { feature: "Message Assistant", limit: "Up to 3 generations" },
    { feature: "Decision Brief", limit: "1 complete brief" },
  ],

  foundingMember: {
    enabled: true,
    headline: "Founding Member pricing",
    body: "Subscribe during launch and keep $39/month for as long as you stay subscribed — even after the price goes up for everyone else.",
  },

  links: {
    appStoreUrl: import.meta.env.VITE_APP_STORE_URL || "https://apps.apple.com/app/idXXXXXXXXX",
    webAppUrl: import.meta.env.VITE_WEB_APP_URL || "https://app.perscivo.com",
    signInUrl: import.meta.env.VITE_WEB_APP_URL || "https://app.perscivo.com",
    contactEmail: "hello@perscivo.com",
  },

  social: [
    { label: "X", url: "https://x.com/perscivo" },
    { label: "Instagram", url: "https://instagram.com/perscivo" },
    { label: "LinkedIn", url: "https://linkedin.com/company/perscivo" },
  ],

  features: [
    {
      id: "profile-intelligence",
      tag: "READ THE PROFILE",
      title: "Profile Intelligence",
      description:
        "Reads a profile the way a sharp, unemotional friend would — patterns and gaps you'd otherwise miss.",
    },
    {
      id: "conversation-intelligence",
      tag: "READ THE CONVERSATION",
      title: "Conversation Intelligence",
      description:
        "A clear read on tone, reciprocity, and change over time — pulled from what was actually said.",
    },
    {
      id: "photo-ranking",
      tag: "RANK THE PHOTOS",
      title: "Photo Ranking",
      description:
        "Every photo ranked with a stated reason — not just a score you have to take on faith.",
    },
    {
      id: "profile-optimization",
      tag: "IMPROVE YOUR PROFILE",
      title: "Profile Optimization",
      description:
        "Specific edits to your own profile, ranked by expected impact — not generic advice.",
    },
    {
      id: "message-assistant",
      tag: "RESPOND WITH CONTEXT",
      title: "Message Assistant",
      description:
        "Replies grounded in the real conversation in front of you — never a generic opener with a name swapped in.",
    },
    {
      id: "decision-briefs",
      tag: "SEE THE EVIDENCE",
      title: "Decision Briefs",
      description:
        "The evidence, the pattern, and a stated confidence level — so you see exactly why, not just what.",
    },
    {
      id: "decision-memory",
      tag: "REMEMBER WHAT YOU LEARNED",
      title: "Decision Memory",
      description:
        "What you've learned persists — every new signal builds on the last, instead of starting over.",
    },
  ],

  // Replace src with real exported screenshots before launch.
  // Recommended: 1290x2796 (iPhone 15/16 Pro Max) PNG, dark UI, no status bar chrome.
  screenshots: [
    {
      id: "decision-brief",
      src: "/screenshots/decision-brief.png",
      alt: "Perscivo Decision Brief screen showing evidence, pattern, and confidence level",
      caption: "A Decision Brief — evidence, pattern, and confidence in one view.",
    },
    {
      id: "profile-intelligence",
      src: "/screenshots/profile-intelligence.png",
      alt: "Perscivo Profile Intelligence screen highlighting patterns in a profile",
      caption: "Profile Intelligence — patterns surfaced, not buried in text.",
    },
    {
      id: "conversation-intelligence",
      src: "/screenshots/conversation-intelligence.png",
      alt: "Perscivo Conversation Intelligence screen showing tone and reciprocity over time",
      caption: "Conversation Intelligence — tone and reciprocity, tracked over time.",
    },
    {
      id: "photo-ranking",
      src: "/screenshots/photo-ranking.png",
      alt: "Perscivo Photo Ranking screen showing ranked photos with stated reasons",
      caption: "Photo Ranking — every rank comes with a reason.",
    },
  ],

  // PLACEHOLDER CONTENT — replace with real, consented testimonials before launch.
  // Keep names generic/first-initial until quotes are verified and permissioned.
  testimonials: [
    {
      quote:
        "I stopped re-reading the same three messages looking for a sign. The brief just laid out what was actually there.",
      name: "M.",
      role: "Perscivo user",
    },
    {
      quote:
        "It didn't tell me what to do. It told me what I actually had — which turned out to be more useful.",
      name: "R.",
      role: "Perscivo user",
    },
    {
      quote:
        "The confidence rating changed how I read my own instincts. Sometimes it confirmed them, sometimes it didn't.",
      name: "J.",
      role: "Perscivo user",
    },
  ],

  faq: [
    {
      question: "Is Perscivo a dating app?",
      answer:
        "No. Perscivo doesn't match, browse, or introduce. You bring the relationship you're already navigating — Perscivo helps you read the evidence clearly.",
    },
    {
      question: "Does Perscivo guarantee an outcome?",
      answer:
        "No — be skeptical of anything that claims to. Perscivo builds your confidence by organizing evidence clearly. It doesn't predict how someone else will act.",
    },
    {
      question: "Is this matchmaking, therapy, or coaching?",
      answer:
        "No. It's not a matchmaker, therapist, or coach, and doesn't replace one. It organizes evidence and explains its reasoning — the decision stays yours.",
    },
    {
      question: "What does 'explainable recommendation' actually mean?",
      answer:
        "Every recommendation is tied to specific evidence and a stated confidence level. You can always trace it back — no black-box score with no reasoning shown.",
    },
    {
      question: "What happens to the information I put into Perscivo?",
      answer:
        "It's used only to generate your analysis and is never sold. Full detail is in our Privacy Policy.",
    },
    {
      question: "How does the free trial work?",
      answer:
        "24 hours of full access — real analyses, not a demo. A card is required to start, and your subscription begins automatically at $39/month unless you cancel before the trial ends. Cancelling takes one step, in the app.",
    },
    {
      question: "Why does the trial need a card upfront?",
      answer:
        "So the trial can give you the complete product — full explanations, full confidence scoring, real analyses — instead of a limited demo. We'd rather be upfront about billing than pretend it's free with no catch.",
    },
    {
      question: "What's the Founding Member price?",
      answer:
        "Subscribe during launch and your $39/month is locked in for as long as you stay subscribed, even if the price rises for new members later. No action needed — it applies automatically.",
    },
    {
      question: "Can I use Perscivo on the web, or only on iPhone?",
      answer: "Both — iPhone and web, same account, same analysis, either way.",
    },
  ],

  analytics: {
    enabled: true,
    writeKey: import.meta.env.VITE_ANALYTICS_WRITE_KEY || "",
  },
};
