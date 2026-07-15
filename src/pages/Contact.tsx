import { useState, type FormEvent } from "react";
import { SEO } from "@/components/layout/SEO";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site.config";
import { track } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", topic: "General", message: "" });

  const handleChange =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      // TODO: wire to your form backend / email API (e.g. a serverless function
      // that sends via Postmark/Resend, or a service like Formspree).
      // await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
      await new Promise((r) => setTimeout(r, 500));
      track("CONTACT_FORM_SUBMIT", { topic: form.topic });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <>
        <SEO title="Contact — Perscivo" description="Get in touch with the Perscivo team." path="/contact" />
        <Section className="min-h-[60vh] flex items-center">
          <div className="max-w-md">
            <h1 className="text-display-lg font-semibold text-text">Message sent.</h1>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              We'll get back to you at {form.email || "the address you provided"}, usually
              within one business day.
            </p>
          </div>
        </Section>
      </>
    );
  }

  return (
    <>
      <SEO title="Contact — Perscivo" description="Get in touch with the Perscivo team." path="/contact" />
      <Section>
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="text-display-lg font-semibold text-text text-balance">
              Get in touch.
            </h1>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
              Questions about your account, billing, or the product — we read everything
              that comes through here.
            </p>
            <p className="mt-8 font-mono text-[13px] text-muted">
              Or email us directly at{" "}
              <a href={`mailto:${siteConfig.links.contactEmail}`} className="text-accent-bright underline underline-offset-2">
                {siteConfig.links.contactEmail}
              </a>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Field label="Name">
              <input
                required
                value={form.name}
                onChange={handleChange("name")}
                className="input"
                placeholder="Your name"
              />
            </Field>
            <Field label="Email">
              <input
                required
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                className="input"
                placeholder="you@email.com"
              />
            </Field>
            <Field label="Topic">
              <select value={form.topic} onChange={handleChange("topic")} className="input">
                <option>General</option>
                <option>Billing</option>
                <option>Account &amp; privacy</option>
                <option>Press</option>
                <option>Bug report</option>
              </select>
            </Field>
            <Field label="Message">
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={handleChange("message")}
                className="input resize-none"
                placeholder="How can we help?"
              />
            </Field>

            <Button type="submit" size="lg" disabled={status === "submitting"} className="mt-1">
              {status === "submitting" ? "Sending…" : "Send message"}
            </Button>
            {status === "error" && (
              <p className="text-[13px] text-signal-low">
                Something went wrong — email us directly at {siteConfig.links.contactEmail}.
              </p>
            )}
          </form>
        </div>
      </Section>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[13px] font-medium text-text">{label}</span>
      {children}
    </label>
  );
}
