/**
 * PLACEHOLDER MARK — no Perscivo icon file was supplied with the brief.
 * This is a simple geometric stand-in (converging signal lines resolving
 * to a single point — evidence converging into a decision) that fits the
 * palette and works at favicon size. Swap for the real brand icon by
 * replacing this component; every usage across the site imports from here.
 */
export function Logomark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 7L11 11.2"
        stroke="#5E7CFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M3 17L11 12.8"
        stroke="#5E7CFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M3 12L11 12"
        stroke="#5E7CFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.8"
      />
      <circle cx="16.5" cy="12" r="4.5" stroke="#F5F7FA" strokeWidth="1.6" />
      <circle cx="16.5" cy="12" r="1.4" fill="#F5F7FA" />
    </svg>
  );
}
