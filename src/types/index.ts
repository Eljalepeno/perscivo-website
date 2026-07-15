export type LaunchMode = "live" | "waitlist" | "coming-soon";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** 1-5, used for optional star display. Omit to hide. */
  rating?: number;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  /** short tag shown as a mono eyebrow above the title, e.g. "01 · INPUT" */
  tag: string;
}

export interface ScreenshotAsset {
  id: string;
  /** path relative to /public, e.g. /screenshots/decision-brief.png */
  src: string;
  alt: string;
  caption: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface TrialLimitItem {
  feature: string;
  limit: string;
}

export interface FoundingMemberConfig {
  enabled: boolean;
  headline: string;
  body: string;
}

export interface SiteConfig {
  launchMode: LaunchMode;
  product: {
    name: string;
    tagline: string;
    category: string;
  };
  pricing: {
    trialHours: number;
    monthlyPrice: number;
    currency: string;
    cancelAnytimeCopy: string;
    cardRequired: boolean;
  };
  trialLimits: TrialLimitItem[];
  foundingMember: FoundingMemberConfig;
  links: {
    appStoreUrl: string;
    webAppUrl: string;
    signInUrl: string;
    contactEmail: string;
  };
  social: SocialLink[];
  features: FeatureItem[];
  screenshots: ScreenshotAsset[];
  testimonials: Testimonial[];
  faq: FAQItem[];
  analytics: {
    enabled: boolean;
    writeKey: string;
  };
}
