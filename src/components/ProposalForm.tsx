"use client";

import {
  CURRENCIES,
  TONES,
  type ProposalInput,
} from "@/lib/types";

type Props = {
  value: ProposalInput;
  onChange: (next: ProposalInput) => void;
  onSubmit: () => void;
  onSample: () => void;
  loading: boolean;
};

const fieldClass =
  "w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground " +
  "placeholder:text-muted/60 outline-none transition focus:border-accent " +
  "focus:ring-4 focus:ring-[var(--ring)]";

const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted";

export default function ProposalForm({
  value,
  onChange,
  onSubmit,
  onSample,
  loading,
}: Props) {
  function set<K extends keyof ProposalInput>(key: K, v: ProposalInput[K]) {
    onChange({ ...value, [key]: v });
  }

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="brief" className={labelClass}>
            Client brief
          </label>
          <button
            type="button"
            onClick={onSample}
            className="text-xs font-semibold text-accent-ink transition hover:opacity-70"
          >
            Try a sample ↘
          </button>
        </div>
        <textarea
          id="brief"
          required
          rows={7}
          value={value.brief}
          onChange={(e) => set("brief", e.target.value)}
          placeholder="Paste the client's email or describe the project in plain English… the messier the better."
          className={`${fieldClass} resize-y leading-relaxed`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="businessName" className={labelClass}>
            Your business
          </label>
          <input
            id="businessName"
            value={value.businessName}
            onChange={(e) => set("businessName", e.target.value)}
            placeholder="Rivera Studio"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="fromName" className={labelClass}>
            Your name
          </label>
          <input
            id="fromName"
            value={value.fromName}
            onChange={(e) => set("fromName", e.target.value)}
            placeholder="Alex Rivera"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-1">
          <label htmlFor="currency" className={labelClass}>
            Currency
          </label>
          <select
            id="currency"
            value={value.currency}
            onChange={(e) => set("currency", e.target.value as ProposalInput["currency"])}
            className={`${fieldClass} cursor-pointer`}
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="col-span-2">
          <label htmlFor="rateGuidance" className={labelClass}>
            Rate / budget guidance
          </label>
          <input
            id="rateGuidance"
            value={value.rateGuidance}
            onChange={(e) => set("rateGuidance", e.target.value)}
            placeholder="e.g. $75/hr, or ~$5k project"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <span className={labelClass}>Tone</span>
        <div className="inline-flex w-full rounded-xl border border-border bg-surface p-1">
          {TONES.map((t) => {
            const active = value.tone === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => set("tone", t)}
                aria-pressed={active}
                className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-foreground text-background shadow-sm"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="group mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_var(--ring)] transition hover:brightness-105 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Spinner />
            Drafting your proposal…
          </>
        ) : (
          <>
            Generate proposal
            <span className="transition group-hover:translate-x-0.5">→</span>
          </>
        )}
      </button>
    </form>
  );
}

function Spinner() {
  return (
    <span
      aria-hidden
      className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
    />
  );
}
