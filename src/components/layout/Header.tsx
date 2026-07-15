import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site.config";
import { track } from "@/lib/analytics";
import { Logomark } from "@/components/layout/Logomark";

const navLinks = [
  { label: "How it works", hash: "#how-it-works" },
  { label: "Features", hash: "#features" },
  { label: "Pricing", hash: "#pricing" },
  { label: "FAQ", hash: "#faq" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-bg/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          <Logomark className="h-6 w-6" />
          <span>{siteConfig.product.name}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
          {navLinks.map((l) => (
            <a key={l.hash} href={`/${l.hash}`} className="hover:text-text transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <NavLink
            to="/sign-in"
            className="text-sm text-muted hover:text-text transition-colors px-3"
            onClick={() => track("SIGN_IN_CLICK", { location: "header" })}
          >
            Sign in
          </NavLink>
          <ButtonLink
            to="/sign-in"
            size="md"
            onClick={() => track("TRIAL_CTA_CLICK", { location: "header" })}
          >
            Start Your {siteConfig.pricing.trialHours}-Hour Trial
          </ButtonLink>
        </div>

        <button
          className="md:hidden p-2 -mr-2 text-text"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </Container>

      {open && (
        <div className="md:hidden border-t border-border bg-bg">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <a
                key={l.hash}
                href={`/${l.hash}`}
                className="py-2.5 text-muted hover:text-text transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 pt-3 border-t border-border">
              <ButtonLink to="/sign-in" variant="secondary" onClick={() => setOpen(false)}>
                Sign in
              </ButtonLink>
              <ButtonLink to="/sign-in" variant="primary" onClick={() => setOpen(false)}>
                Start Your {siteConfig.pricing.trialHours}-Hour Trial
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
