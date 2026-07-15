interface EvidenceRow {
  label: string;
  weight: number; // 0-100
  tone: "high" | "medium" | "low";
}

const rows: EvidenceRow[] = [
  { label: "Response time, 14-day trend", weight: 82, tone: "high" },
  { label: "Plan follow-through", weight: 71, tone: "high" },
  { label: "Topic reciprocity", weight: 48, tone: "medium" },
  { label: "Weekend availability pattern", weight: 23, tone: "low" },
];

const toneColor: Record<EvidenceRow["tone"], string> = {
  high: "bg-signal-high",
  medium: "bg-signal-medium",
  low: "bg-signal-low",
};

export function DecisionBriefCard() {
  return (
    <div
      className="relative w-full max-w-[420px] rounded-card border border-border bg-surface shadow-card animate-rise"
      style={{ animationDelay: "150ms" }}
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-signal-high animate-pulse-dot" />
          <span className="eyebrow !text-muted">DECISION BRIEF</span>
        </div>
        <span className="font-mono text-[11px] text-muted">#0412</span>
      </div>

      <div className="px-5 pt-5">
        <p className="text-[15px] leading-snug text-text">
          Is this pattern of last-minute cancellations getting better or worse?
        </p>
      </div>

      <div className="px-5 pt-5 flex flex-col gap-3">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[13px] text-muted">{row.label}</span>
              <span className="font-mono text-[12px] text-text">{row.weight}%</span>
            </div>
            <div className="h-1.5 w-full rounded-pill bg-surface2 overflow-hidden">
              <div
                className={`h-full rounded-pill ${toneColor[row.tone]}`}
                style={{ width: `${row.weight}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-border px-5 py-4 flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wide text-muted">Confidence</p>
          <p className="font-mono text-sm text-text">Moderate · 68%</p>
        </div>
        <span className="rounded-pill border border-border px-3 py-1.5 text-[11px] font-mono text-muted">
          3 sources
        </span>
      </div>
    </div>
  );
}
