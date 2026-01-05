export default function Stepper({ step }: { step: 1 | 2 | 3 }) {
  const steps = [
    { n: 1, label: "Plan" },
    { n: 2, label: "Details" },
    { n: 3, label: "Confirm" },
  ] as const;

  const progress = ((step - 1) / 2) * 100;

  return (
    <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">
        <span>Step {step} of 3</span>
        <span>{steps[step - 1].label}</span>
      </div>
      <div className="mt-3 h-1.5 w-full rounded-full bg-black/10">
        <div
          className="h-1.5 rounded-full bg-[color:var(--accent)] transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        {steps.map((s) => {
          const active = step === s.n;
          const done = step > s.n;
          return (
            <div
              key={s.n}
              className={[
                "flex items-center gap-2 rounded-full border px-2 py-1 transition",
                active
                  ? "border-[color:var(--accent)] bg-blue-600/10 text-[color:var(--ink)]"
                  : done
                  ? "border-emerald-600/30 bg-emerald-600/10 text-[color:var(--ink)]"
                  : "border-black/10 bg-white/70 text-[color:var(--muted)]",
              ].join(" ")}
            >
              <span className="font-semibold">{s.n}</span>
              <span>{s.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
