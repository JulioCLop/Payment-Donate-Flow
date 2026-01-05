"use client";

import React, { useEffect, useMemo, useState } from "react";
import TrustBar from "@/components/ui/TrustBar";
import Stepper from "@/components/ui/Stepper";
import Field from "@/components/ui/Field";
import SummaryCard from "@/components/ui/SummaryCard";

type Frequency = "one-time" | "monthly";
type Step = 1 | 2 | 3;

type FormState = {
  amount: number;
  frequency: Frequency;
  name: string;
  email: string;
  phone: string;
  address1: string;
  city: string;
  state: string;
  zip: string;
  addAmenities: boolean;
  note: string;
};

const DEFAULT: FormState = {
  amount: 129,
  frequency: "monthly",
  name: "",
  email: "",
  phone: "",
  address1: "",
  city: "",
  state: "",
  zip: "",
  addAmenities: true,
  note: "",
};

const PRESETS = [
  { amount: 29, label: "Day pass", desc: "Single day access" },
  { amount: 129, label: "5-day pack", desc: "Flexible visits" },
  { amount: 249, label: "Monthly flex", desc: "30-day access" },
  { amount: 449, label: "Dedicated desk", desc: "Reserved seat" },
];

function clampMoney(n: number) {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.round(n * 100) / 100);
}

function formatMoney(n: number) {
  return "$" + n.toFixed(2);
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function isUSZip(v: string) {
  return /^\d{5}(-\d{4})?$/.test(v.trim());
}

function normalizePhone(v: string) {
  const digits = v.replace(/[^\d]/g, "").slice(0, 10);
  const a = digits.slice(0, 3);
  const b = digits.slice(3, 6);
  const c = digits.slice(6, 10);
  if (digits.length <= 3) return a;
  if (digits.length <= 6) return `(${a}) ${b}`;
  return `(${a}) ${b}-${c}`;
}

function calcAmenitiesFee(amount: number) {
  const fee = amount * 0.12;
  return Math.round(fee * 100) / 100;
}

export default function DonationFlowClient() {
  const [step, setStep] = useState<Step>(1);
  const [state, setState] = useState<FormState>(DEFAULT);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const theme = {
    "--ink": "#0f172a",
    "--muted": "#475569",
    "--sand": "#f1f5f9",
    "--surface": "rgba(255, 255, 255, 0.86)",
    "--surface-strong": "#ffffff",
    "--accent": "#2563eb",
    "--accent-2": "#22c55e",
    "--ring": "rgba(37, 99, 235, 0.25)",
  } as React.CSSProperties;

  // Restore saved state
  useEffect(() => {
    try {
      const raw = localStorage.getItem("workspace_checkout_v1");
      if (raw) setState({ ...DEFAULT, ...JSON.parse(raw) });
    } catch {}
  }, []);

  // Save state
  useEffect(() => {
    try {
      localStorage.setItem("workspace_checkout_v1", JSON.stringify(state));
    } catch {}
  }, [state]);

  const amenitiesFee = useMemo(() => calcAmenitiesFee(state.amount), [state.amount]);
  const total = useMemo(
    () => clampMoney(state.amount + (state.addAmenities ? amenitiesFee : 0)),
    [state.amount, state.addAmenities, amenitiesFee]
  );

  const errors = useMemo(() => {
    const e: Record<string, string> = {};

    // Step 1 validations
    if (state.amount <= 0) e.amount = "Enter an amount greater than $0.";

    // Step 2 validations
    if (!state.name.trim()) e.name = "Name is required.";
    if (!state.email.trim() || !isEmail(state.email)) e.email = "Enter a valid email.";
    if (state.phone.trim() && normalizePhone(state.phone).replace(/[^\d]/g, "").length < 10)
      e.phone = "Enter a 10-digit phone number.";

    // Optional address validations (still helpful)
    if (state.zip.trim() && !isUSZip(state.zip)) e.zip = "Enter a valid ZIP code.";

    return e;
  }, [state]);

  function markTouched(key: keyof FormState) {
    setTouched((p) => ({ ...p, [key]: true }));
  }

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((p) => ({ ...p, [key]: value }));
  }

  function canProceedFromStep1() {
    return !errors.amount;
  }
  function canProceedFromStep2() {
    return !errors.name && !errors.email && !errors.phone && !errors.zip;
  }

  async function submit() {
    setSubmitting(true);

    // Fake API delay
    await new Promise((r) => setTimeout(r, 900));

    setSubmitting(false);
    setSuccess(true);

    // Optional: clear saved state after success
    try {
      localStorage.removeItem("workspace_checkout_v1");
    } catch {}
  }

  if (success) {
    return (
      <main
        style={theme}
        className="relative min-h-screen overflow-hidden bg-[color:var(--sand)] text-[color:var(--ink)]"
      >
        <Backdrop />
        <div className="relative mx-auto max-w-[1100px] px-4 py-12">
          <header className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[color:var(--surface)] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                Case Study 02
              </div>
              <h1 className="font-display text-3xl leading-tight sm:text-4xl">
                Atlas Workspace Membership Checkout
              </h1>
              <p className="text-sm text-[color:var(--muted)]">
                Modern checkout for coworking access with flexible plans and instant booking.
              </p>
            </div>
            <div className="rounded-[24px] border border-black/10 bg-[color:var(--surface)] p-5 shadow-[0_25px_60px_rgba(15,23,42,0.12)]">
              <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Next steps</div>
              <div className="mt-3 space-y-2 text-sm text-[color:var(--muted)]">
                <div className="flex items-center justify-between rounded-2xl border border-black/10 bg-white/70 px-3 py-2">
                  <span className="text-[color:var(--ink)]">Mobile access pass</span>
                  <span>Instant</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-black/10 bg-white/70 px-3 py-2">
                  <span className="text-[color:var(--ink)]">Welcome tour</span>
                  <span>Scheduled</span>
                </div>
              </div>
            </div>
          </header>

          <div className="mt-6 rounded-[28px] border border-black/10 bg-[color:var(--surface)] p-6 shadow-[0_30px_70px_rgba(15,23,42,0.12)] motion-safe:animate-[fade-up_700ms_ease]">
            <div className="flex flex-col items-start gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-600/10 px-3 py-2 text-sm text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                Membership active (demo)
              </div>
              <h2 className="font-display text-2xl">Welcome to Atlas Workspace.</h2>
              <p className="max-w-[70ch] text-sm text-[color:var(--muted)]">
                This is a front-end demo. In production you would confirm the payment with Stripe (PaymentIntent) or your
                processor before activating access.
              </p>

              <button
                onClick={() => {
                  setSuccess(false);
                  setStep(1);
                  setState(DEFAULT);
                  setTouched({});
                }}
                className="mt-2 rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:-translate-y-0.5 hover:bg-white"
              >
                Start another checkout
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      style={theme}
      className="relative min-h-screen overflow-hidden bg-[color:var(--sand)] text-[color:var(--ink)]"
    >
      <Backdrop />

      <div className="relative mx-auto max-w-[1200px] px-4 py-10 md:py-14">
        <header className="grid gap-6 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[color:var(--surface)] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
              Case Study 02
            </div>
            <h1 className="font-display text-[clamp(32px,4vw,54px)] leading-tight">
              Atlas Workspace Membership Checkout
            </h1>
            <p className="text-base text-[color:var(--muted)]">
              Modern checkout for coworking memberships with flexible access, room booking, and instant passes.
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-[color:var(--muted)]">
              <span className="rounded-full border border-black/10 bg-white/70 px-3 py-1">Day passes</span>
              <span className="rounded-full border border-black/10 bg-white/70 px-3 py-1">Monthly memberships</span>
              <span className="rounded-full border border-black/10 bg-white/70 px-3 py-1">Room booking</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                className="rounded-2xl border border-black/10 bg-[linear-gradient(120deg,var(--accent),var(--accent-2))] px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(37,99,235,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_45px_rgba(37,99,235,0.25)]"
                href="#demo"
              >
                Try checkout
              </a>
              <a
                className="rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:-translate-y-0.5 hover:bg-white"
                href="#case"
              >
                Open case study
              </a>
            </div>
          </div>

          <div className="rounded-[28px] border border-black/10 bg-[color:var(--surface)] p-6 shadow-[0_30px_70px_rgba(15,23,42,0.12)] motion-safe:animate-[fade-up_700ms_ease]">
            <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Outcomes</div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Stat value="+22%" label="Plan upgrades" note="Clear tiering" />
              <Stat value="-31%" label="Form drop-off" note="Inline recovery" />
              <Stat value="2.6x" label="Mobile speed" note="Larger targets" />
            </div>
            <div className="mt-4 rounded-2xl border border-black/10 bg-white/70 px-4 py-3 text-sm text-[color:var(--muted)]">
              Members see their access plan, add-ons, and total at every step.
            </div>
          </div>
        </header>

        <div className="mt-8">
          <TrustBar />
        </div>

        <div id="demo" className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <section className="rounded-[28px] border border-black/10 bg-[color:var(--surface)] p-5 shadow-[0_30px_70px_rgba(15,23,42,0.12)] sm:p-6">
            <Stepper step={step} />

            {step === 1 && (
              <div className="mt-6 space-y-5 motion-safe:animate-[fade-up_700ms_ease]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl">Choose your access</h2>
                    <p className="mt-1 text-sm text-[color:var(--muted)]">
                      Pick a pass or membership. You can switch to monthly anytime.
                    </p>
                  </div>
                  <div className="rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs text-[color:var(--muted)]">
                    Most popular: Monthly flex
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PRESETS.map((preset) => {
                    const active = state.amount === preset.amount;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => set("amount", preset.amount)}
                        className={[
                          "rounded-2xl border px-3 py-3 text-left transition",
                          active
                            ? "border-[color:var(--accent)] bg-white shadow-[0_12px_30px_rgba(37,99,235,0.18)]"
                            : "border-black/10 bg-white/70 hover:-translate-y-0.5 hover:bg-white",
                        ].join(" ")}
                      >
                        <div className="text-[11px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
                          {preset.label}
                        </div>
                        <div className="mt-1 font-display text-xl text-[color:var(--ink)]">
                          {formatMoney(preset.amount)}
                        </div>
                        <div className="text-[11px] text-[color:var(--muted)]">{preset.desc}</div>
                      </button>
                    );
                  })}
                </div>

                <div className="grid gap-3">
                  <Field
                    label="Custom team plan"
                    hint="Enter a monthly budget for teams or enterprise access."
                    error={touched.amount ? errors.amount : undefined}
                  >
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]">$</span>
                      <input
                        value={String(state.amount)}
                        onChange={(e) => set("amount", clampMoney(Number(e.target.value)))}
                        onBlur={() => markTouched("amount")}
                        inputMode="decimal"
                        className="w-full rounded-2xl border border-black/10 bg-white/80 px-8 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
                        aria-invalid={!!errors.amount}
                      />
                    </div>
                  </Field>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white/70 p-4">
                    <div className="text-sm">
                      <div className="font-semibold text-[color:var(--ink)]">Billing cadence</div>
                      <div className="text-xs text-[color:var(--muted)]">
                        Monthly memberships renew automatically.
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Toggle
                        active={state.frequency === "one-time"}
                        onClick={() => set("frequency", "one-time")}
                        label="Drop-in"
                      />
                      <Toggle
                        active={state.frequency === "monthly"}
                        onClick={() => set("frequency", "monthly")}
                        label="Monthly membership"
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-3 rounded-2xl border border-black/10 bg-white/70 p-4">
                    <input
                      type="checkbox"
                      checked={state.addAmenities}
                      onChange={(e) => set("addAmenities", e.target.checked)}
                      className="mt-1 h-4 w-4 accent-blue-600"
                    />
                    <div className="text-sm">
                      <div className="font-semibold text-[color:var(--ink)]">Add amenity bundle</div>
                      <div className="text-xs text-[color:var(--muted)]">
                        Phone booths, lockers, printing. Adds {formatMoney(amenitiesFee)}.
                      </div>
                    </div>
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-sm text-[color:var(--muted)]">
                    Total today: <span className="font-semibold text-[color:var(--ink)]">{formatMoney(total)}</span>
                  </div>
                  <button
                    type="button"
                    disabled={!canProceedFromStep1()}
                    onClick={() => setStep(2)}
                    className={[
                      "rounded-2xl px-4 py-3 text-sm font-semibold transition",
                      canProceedFromStep1()
                        ? "border border-black/10 bg-[linear-gradient(120deg,var(--accent),var(--accent-2))] text-white shadow-[0_18px_40px_rgba(37,99,235,0.25)] hover:-translate-y-0.5"
                        : "border border-black/10 bg-white/50 text-black/40 cursor-not-allowed",
                    ].join(" ")}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="mt-6 space-y-5 motion-safe:animate-[fade-up_700ms_ease]">
                <div>
                  <h2 className="font-display text-2xl">Member details</h2>
                  <p className="mt-1 text-sm text-[color:var(--muted)]">
                    Who should receive the access pass?
                  </p>
                </div>

                <div className="grid gap-3">
                  <Field label="Member name" error={touched.name ? errors.name : undefined}>
                    <input
                      value={state.name}
                      onChange={(e) => set("name", e.target.value)}
                      onBlur={() => markTouched("name")}
                      className="w-full rounded-2xl border border-black/10 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
                      autoComplete="name"
                    />
                  </Field>

                  <div className="grid gap-3 md:grid-cols-2">
                    <Field label="Work email" error={touched.email ? errors.email : undefined}>
                      <input
                        value={state.email}
                        onChange={(e) => set("email", e.target.value)}
                        onBlur={() => markTouched("email")}
                        className="w-full rounded-2xl border border-black/10 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
                        autoComplete="email"
                        inputMode="email"
                      />
                    </Field>

                    <Field label="Phone (optional)" error={touched.phone ? errors.phone : undefined}>
                      <input
                        value={state.phone}
                        onChange={(e) => set("phone", normalizePhone(e.target.value))}
                        onBlur={() => markTouched("phone")}
                        className="w-full rounded-2xl border border-black/10 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
                        autoComplete="tel"
                        inputMode="tel"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <Field label="Billing address (optional)">
                      <input
                        value={state.address1}
                        onChange={(e) => set("address1", e.target.value)}
                        className="w-full rounded-2xl border border-black/10 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
                        autoComplete="street-address"
                      />
                    </Field>

                    <Field label="City (optional)">
                      <input
                        value={state.city}
                        onChange={(e) => set("city", e.target.value)}
                        className="w-full rounded-2xl border border-black/10 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
                        autoComplete="address-level2"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-3 md:grid-cols-3">
                    <Field label="State (optional)">
                      <input
                        value={state.state}
                        onChange={(e) => set("state", e.target.value)}
                        className="w-full rounded-2xl border border-black/10 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
                        autoComplete="address-level1"
                      />
                    </Field>

                    <Field label="ZIP (optional)" error={touched.zip ? errors.zip : undefined}>
                      <input
                        value={state.zip}
                        onChange={(e) => set("zip", e.target.value)}
                        onBlur={() => markTouched("zip")}
                        className="w-full rounded-2xl border border-black/10 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
                        inputMode="numeric"
                        autoComplete="postal-code"
                      />
                    </Field>

                    <Field label="Access notes (optional)">
                      <input
                        value={state.note}
                        onChange={(e) => set("note", e.target.value)}
                        className="w-full rounded-2xl border border-black/10 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
                      />
                    </Field>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:-translate-y-0.5 hover:bg-white"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTouched((p) => ({ ...p, name: true, email: true, phone: true, zip: true }));
                      if (canProceedFromStep2()) setStep(3);
                    }}
                    className={[
                      "rounded-2xl px-4 py-3 text-sm font-semibold transition",
                      canProceedFromStep2()
                        ? "border border-black/10 bg-[linear-gradient(120deg,var(--accent),var(--accent-2))] text-white shadow-[0_18px_40px_rgba(37,99,235,0.25)] hover:-translate-y-0.5"
                        : "border border-black/10 bg-white/50 text-black/40 cursor-not-allowed",
                    ].join(" ")}
                  >
                    Review
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-6 space-y-5 motion-safe:animate-[fade-up_700ms_ease]">
                <div>
                  <h2 className="font-display text-2xl">Confirm and activate</h2>
                  <p className="mt-1 text-sm text-[color:var(--muted)]">Review plan details and payment.</p>
                </div>

                <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[color:var(--ink)]">
                        {formatMoney(state.amount)} {state.frequency === "monthly" ? "per month" : "one-time"}
                      </div>
                      <div className="text-xs text-[color:var(--muted)]">
                        Member: {state.name} - {state.email}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-[color:var(--muted)]">Total today</div>
                      <div className="text-xl font-semibold text-[color:var(--ink)]">{formatMoney(total)}</div>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2 text-sm text-[color:var(--muted)]">
                    <Row label="Base rate" value={formatMoney(state.amount)} />
                    <Row label="Amenity bundle" value={state.addAmenities ? formatMoney(amenitiesFee) : formatMoney(0)} />
                    <div className="border-t border-black/10 pt-2">
                      <Row label="Total" value={formatMoney(total)} strong />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
                  <div className="text-sm font-semibold text-[color:var(--ink)]">Secure payment (demo UI)</div>
                  <p className="mt-1 text-sm text-[color:var(--muted)]">
                    In production you would capture card details with Stripe Elements or another processor here.
                  </p>
                  <div className="mt-3 grid gap-2 md:grid-cols-3">
                    <FakeInput label="Card number" placeholder="4242 4242 4242 4242" />
                    <FakeInput label="MM/YY" placeholder="12/34" />
                    <FakeInput label="CVC" placeholder="123" />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:-translate-y-0.5 hover:bg-white"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={submit}
                    className={[
                      "rounded-2xl px-4 py-3 text-sm font-semibold transition",
                      submitting
                        ? "border border-black/10 bg-white/60 text-black/40"
                        : "border border-black/10 bg-[linear-gradient(120deg,var(--accent),var(--accent-2))] text-white shadow-[0_18px_40px_rgba(37,99,235,0.25)] hover:-translate-y-0.5",
                    ].join(" ")}
                  >
                    {submitting ? "Processing..." : "Activate membership"}
                  </button>
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-6 lg:sticky lg:top-6">
            <SummaryCard
              amount={state.amount}
              addAmenities={state.addAmenities}
              amenitiesFee={amenitiesFee}
              total={total}
              frequency={state.frequency}
              step={step}
            />

            <div id="case" className="rounded-[28px] border border-black/10 bg-[color:var(--surface)] p-5 shadow-[0_20px_50px_rgba(15,23,42,0.1)]">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs text-[color:var(--muted)]">
                Membership - Conversion - UX - Billing
              </div>

              <h3 className="mt-4 font-display text-lg">Why this converts</h3>
              <div className="mt-3 grid gap-3 text-sm text-[color:var(--muted)]">
                <div className="rounded-2xl border border-black/10 bg-white/70 p-3">
                  <div className="font-semibold text-[color:var(--ink)]">Fewer decisions</div>
                  <div className="mt-1 text-xs">Plan, details, confirm. Nothing extra.</div>
                </div>
                <div className="rounded-2xl border border-black/10 bg-white/70 p-3">
                  <div className="font-semibold text-[color:var(--ink)]">Live totals</div>
                  <div className="mt-1 text-xs">Members see pricing updates instantly.</div>
                </div>
                <div className="rounded-2xl border border-black/10 bg-white/70 p-3">
                  <div className="font-semibold text-[color:var(--ink)]">Trust cues</div>
                  <div className="mt-1 text-xs">Security and support sit beside the CTA.</div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-black/10 bg-white/70 p-3 text-xs text-[color:var(--muted)]">
                Tip: Replace the payment UI with Stripe Elements for production readiness.
              </div>
            </div>
          </aside>
        </div>

        <footer className="mt-10 text-xs text-[color:var(--muted)]">
          (c) {new Date().getFullYear()} - Atlas Workspace Membership Checkout - Case Study 02
        </footer>
      </div>
    </main>
  );
}

function Stat({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white/70 p-3">
      <div className="font-display text-2xl text-[color:var(--ink)]">{value}</div>
      <div className="text-xs font-semibold text-[color:var(--ink)]">{label}</div>
      <div className="mt-1 text-[11px] text-[color:var(--muted)]">{note}</div>
    </div>
  );
}

function Toggle({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-full border px-3 py-2 text-xs font-semibold transition",
        active
          ? "border-[color:var(--accent)] bg-blue-600/10 text-[color:var(--ink)]"
          : "border-black/10 bg-white/70 text-[color:var(--muted)] hover:bg-white",
      ].join(" ")}
    >
      {label}
    </button>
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

function FakeInput({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="grid gap-1">
      <span className="text-xs text-[color:var(--muted)]">{label}</span>
      <input
        placeholder={placeholder}
        className="w-full rounded-2xl border border-black/10 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-[color:var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)]"
      />
    </label>
  );
}

function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.35),transparent_65%)] blur-3xl motion-safe:animate-[float-slow_10s_ease-in-out_infinite]" />
      <div className="absolute top-24 left-[-15%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.32),transparent_65%)] blur-3xl motion-safe:animate-[float-slow_12s_ease-in-out_infinite]" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:48px_48px]" />
    </div>
  );
}
