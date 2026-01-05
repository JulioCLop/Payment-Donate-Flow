export default function TrustBar() {
  return (
    <div className="grid gap-3 rounded-[28px] border border-black/10 bg-[color:var(--surface)] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.08)] md:grid-cols-3">
      <Item title="Instant access" desc="Mobile pass delivered in minutes." tone="bg-blue-600/15" />
      <Item title="Room booking" desc="Reserve meeting rooms in two taps." tone="bg-emerald-500/15" />
      <Item title="Flexible plans" desc="Upgrade, pause, or cancel anytime." tone="bg-cyan-500/15" />
    </div>
  );
}

function Item({ title, desc, tone }: { title: string; desc: string; tone: string }) {
  return (
    <div className="group rounded-2xl border border-black/10 bg-white/70 p-3 transition hover:-translate-y-0.5 hover:bg-white">
      <div className="flex items-start gap-3">
        <span className={`mt-0.5 h-9 w-9 rounded-full ${tone} border border-black/5`} />
        <div>
          <div className="text-sm font-semibold text-[color:var(--ink)]">{title}</div>
          <div className="mt-1 text-xs text-[color:var(--muted)]">{desc}</div>
        </div>
      </div>
    </div>
  );
}
