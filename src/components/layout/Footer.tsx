import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site.config";
import { track } from "@/lib/analytics";
import { Logomark } from "@/components/layout/Logomark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-semibold tracking-tight">
              <Logomark className="h-5 w-5" />
              <span>{siteConfig.product.name}</span>
            </div>
            <p className="mt-3 text-sm text-muted max-w-[220px]">
              {siteConfig.product.tagline}.
            </p>
          </div>

          <FooterColumn
            title="Product"
            links={[
              { label: "How it works", href: "/#how-it-works" },
              { label: "Features", href: "/#features" },
              { label: "Pricing", href: "/#pricing" },
              { label: "Sign in", to: "/sign-in" },
            ]}
          />

          <FooterColumn
            title="Company"
            links={[
              { label: "Contact", to: "/contact" },
              { label: "Privacy Policy", to: "/privacy" },
              { label: "Terms of Service", to: "/terms" },
            ]}
          />

          <div>
            <p className="text-sm font-medium text-text mb-4">Connect</p>
            <ul className="flex flex-col gap-3">
              {siteConfig.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted hover:text-text transition-colors"
                    onClick={() => track("FOOTER_LINK_CLICK", { label: s.label })}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {year} {siteConfig.product.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted max-w-md md:text-right">
            {siteConfig.product.name} is a decision-support tool. It is not a dating,
            matchmaking, or verification service, and does not provide therapy, counseling,
            or professional relationship advice.
          </p>
        </div>
      </Container>
    </footer>
  );
}

interface FooterLink {
  label: string;
  to?: string;
  href?: string;
}

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <p className="text-sm font-medium text-text mb-4">{title}</p>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.label}>
            {l.to ? (
              <Link to={l.to} className="text-sm text-muted hover:text-text transition-colors">
                {l.label}
              </Link>
            ) : (
              <a href={l.href} className="text-sm text-muted hover:text-text transition-colors">
                {l.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
