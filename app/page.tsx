export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.25),transparent_65%)] blur-3xl" />
        <div className="absolute top-32 left-[-12%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.2),transparent_65%)] blur-3xl" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16">
        <header className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Welcome</p>
            <h1 className="font-display text-4xl leading-tight sm:text-5xl">
              Donation Flow Studio
            </h1>
            <p className="text-lg text-slate-600">
              A focused playground for modern checkout and membership flows. Explore conversion-first layouts, reusable
              UI components, and realistic validation patterns.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                className="rounded-full border border-blue-600 bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(37,99,235,0.25)] transition hover:-translate-y-0.5"
                href="/case-studies/checkout-donation-flow"
              >
                Open the case study
              </a>
              <a
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300"
                href="#quickstart"
              >
                Quick start
              </a>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white/90 p-6 shadow-[0_30px_70px_rgba(15,23,42,0.12)]">
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Project overview</div>
              <div className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] text-slate-500">
                v1.0
              </div>
            </div>
            <div className="mt-4 grid gap-3 text-sm text-slate-600">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="font-semibold text-slate-900">Case Study 02</div>
                <div className="text-xs text-slate-500">Atlas Workspace membership checkout</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="font-semibold text-slate-900">Reusable UI Kit</div>
                <div className="text-xs text-slate-500">Trust bar, stepper, fields, summary</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="font-semibold text-slate-900">Client-side flow</div>
                <div className="text-xs text-slate-500">Stateful steps, validation, and summary</div>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[24px] border border-slate-200 bg-white/90 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Primary route</div>
            <h2 className="mt-3 font-display text-xl text-slate-900">Checkout experience</h2>
            <p className="mt-2 text-sm text-slate-600">
              Visit the membership checkout and see the full multi-step flow.
            </p>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
              /case-studies/checkout-donation-flow
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-white/90 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">What you get</div>
            <h2 className="mt-3 font-display text-xl text-slate-900">Conversion tooling</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>- Stepper with progress and context</li>
              <li>- Inline validation and clear errors</li>
              <li>- Summary card with live totals</li>
            </ul>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-white/90 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Designed for</div>
            <h2 className="mt-3 font-display text-xl text-slate-900">Modern memberships</h2>
            <p className="mt-2 text-sm text-slate-600">
              Focused on plan selection, add-ons, and low-friction payment confirmation.
            </p>
          </div>
        </section>

        <section id="quickstart" className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-[24px] border border-slate-200 bg-white/90 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Quick start</div>
            <h2 className="mt-3 font-display text-2xl text-slate-900">Run the project</h2>
            <p className="mt-2 text-sm text-slate-600">
              Launch the dev server and open the checkout route to explore the flow.
            </p>
            <div className="mt-4 grid gap-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                npm run dev
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                /case-studies/checkout-donation-flow
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-white/90 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Explore</div>
            <h2 className="mt-3 font-display text-2xl text-slate-900">Key areas</h2>
            <div className="mt-3 grid gap-3 text-sm text-slate-600">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                app/case-studies/checkout-donation-flow
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">components/ui</div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">app/globals.css</div>
            </div>
          </div>
        </section>

        <footer className="text-xs text-slate-500">
          Built for high-conversion flows and reusable UI systems.
        </footer>
      </div>
    </main>
  );
}
