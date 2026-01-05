type Frequency = "one-time" | "monthly";

function formatMoney(n: number) {
  return "$" + n.toFixed(2);
}

export default function SummaryCard({
  amount,
  addAmenities,
  amenitiesFee,
  total,
  frequency,
  step,
}: {
  amount: number;
  addAmenities: boolean;
  amenitiesFee: number;
  total: number;
  frequency: Frequency;
  step: 1 | 2 | 3;
}) {
  const progress = ((step - 1) / 2) * 100;

  return (
    <div className="rounded-[28px] border border-black/10 bg-[color:var(--surface)] p-5 shadow-[0_25px_60px_rgba(15,23,42,0.1)]">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Membership</div>
        <div className="rounded-full border border-black/10 bg-white/70 px-2 py-1 text-[10px] text-[color:var(--muted)]">
          Step {step}/3
        </div>
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <div className="font-display text-3xl text-[color:var(--ink)]">{formatMoney(amount)}</div>
        <div className="text-xs text-[color:var(--muted)]">
          {frequency === "monthly" ? "Renews monthly" : "One-time access"}
        </div>
      </div>

      <div className="mt-3 h-1.5 w-full rounded-full bg-black/10">
        <div
          className="h-1.5 rounded-full bg-[color:var(--accent)] transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 space-y-2 text-sm">
        <Row label="Base rate" value={formatMoney(amount)} />
        <Row label="Amenity bundle" value={addAmenities ? formatMoney(amenitiesFee) : formatMoney(0)} />
        <div className="border-t border-black/10 pt-2">
          <Row label="Total today" value={formatMoney(total)} strong />
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-black/10 bg-white/70 p-3 text-xs text-[color:var(--muted)]">
        {step === 1 && "Next: add member details, then confirm payment."}
        {step === 2 && "Review the plan and activate access."}
        {step === 3 && "Ready to activate. Keep totals visible for confidence."}
      </div>

      <div className="mt-4 grid gap-2 text-xs text-[color:var(--muted)]">
        <div className="flex items-center justify-between rounded-2xl border border-black/10 bg-white/70 px-3 py-2">
          <span>Access starts</span>
          <span className="font-semibold text-[color:var(--ink)]">Today</span>
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-black/10 bg-white/70 px-3 py-2">
          <span>Cancel anytime</span>
          <span className="font-semibold text-[color:var(--ink)]">Yes</span>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className={strong ? "font-semibold text-[color:var(--ink)]" : "text-[color:var(--muted)]"}>{label}</span>
      <span className={strong ? "font-semibold text-[color:var(--ink)]" : "text-[color:var(--muted)]"}>{value}</span>
    </div>
  );
}
