/**
 * Real Perscivo brand icon (replaces the earlier placeholder mark).
 * Source is a single square PNG (rounded-square app icon) — used as-is
 * everywhere the brand mark appears: header, footer, favicon.
 */
export function Logomark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <img
      src="/logo-icon.png"
      alt="Perscivo"
      className={`${className} rounded-[22%] select-none`}
      draggable={false}
    />
  );
}
