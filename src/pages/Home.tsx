import { SEO } from "@/components/layout/SEO";
import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Features } from "@/components/home/Features";
import { Screenshots } from "@/components/home/Screenshots";
import { Differentiation } from "@/components/home/Differentiation";
import { Pricing } from "@/components/home/Pricing";
import { Reviews } from "@/components/home/Reviews";
import { FAQ } from "@/components/home/FAQ";
import { ClosingCTA } from "@/components/home/ClosingCTA";

export default function Home() {
  return (
    <>
      <SEO
        title="Perscivo — Decision Intelligence for Relationships"
        description="Perscivo helps you organize evidence, identify patterns, and get explainable recommendations for relationship decisions. Not a dating app, matchmaker, or coach."
        path="/"
      />
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <Screenshots />
      <Differentiation />
      <Pricing />
      <Reviews />
      <FAQ />
      <ClosingCTA />
    </>
  );
}
