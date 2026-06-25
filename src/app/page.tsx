"use client";

import { useState } from "react";
import ProposalForm from "@/components/ProposalForm";
import ProposalView from "@/components/ProposalView";
import {
  EMPTY_INPUT,
  SAMPLE_INPUT,
  type Proposal,
  type ProposalInput,
} from "@/lib/types";

type Result = { proposal: Proposal; source: "ai" | "mock" };

export default function Home() {
  const [input, setInput] = useState<ProposalInput>(EMPTY_INPUT);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  async function generate() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Generation failed.");
      setResult(data as Result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-bg min-h-full">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-2.5">
          <Logo />
          <span className="text-lg font-bold tracking-tight">PitchPilot</span>
        </div>
        <a
          href="https://platform.claude.com"
          target="_blank"
          rel="noreferrer"
          className="hidden text-sm font-medium text-muted transition hover:text-foreground sm:block"
        >
          Powered by Claude ↗
        </a>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-3xl px-5 pb-8 pt-6 text-center sm:pt-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Win the deal before your competitor replies
        </span>
        <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
          Turn a messy brief into a{" "}
          <span className="text-accent-ink">winning proposal</span> in seconds.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-muted">
          Paste a client&apos;s email or a rough description. PitchPilot writes a
          polished proposal — scope, deliverables, timeline, and three pricing
          tiers — ready to copy and send.
        </p>
      </section>

      {/* App */}
      <main className="mx-auto grid max-w-6xl gap-6 px-5 pb-20 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        {/* Form */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-2xl border border-border bg-surface/70 p-5 shadow-[0_24px_60px_-40px_rgba(23,19,15,0.5)] backdrop-blur sm:p-6">
            <ProposalForm
              value={input}
              onChange={setInput}
              onSubmit={generate}
              onSample={() => setInput(SAMPLE_INPUT)}
              loading={loading}
            />
          </div>
          <p className="mt-3 px-1 text-xs leading-relaxed text-muted">
            No API key set? You&apos;ll get a realistic sample proposal so you can
            see the flow. Add{" "}
            <code className="rounded bg-foreground/5 px-1 py-0.5 font-mono">
              ANTHROPIC_API_KEY
            </code>{" "}
            to generate one tailored to each brief.
          </p>
        </div>

        {/* Output */}
        <div className="min-h-[60vh] rounded-2xl border border-border bg-surface/40 p-5 sm:p-8">
          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {loading ? (
            <LoadingState />
          ) : result ? (
            <ProposalView proposal={result.proposal} source={result.source} />
          ) : (
            !error && <EmptyState />
          )}
        </div>
      </main>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex h-full min-h-[50vh] flex-col items-center justify-center text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface">
        <Logo size={26} />
      </div>
      <h3 className="text-lg font-semibold text-foreground">
        Your proposal will appear here
      </h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">
        Fill in the brief on the left and hit{" "}
        <span className="font-medium text-foreground">Generate proposal</span> — or
        load a sample to see what you&apos;ll get.
      </p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3 text-sm font-medium text-muted">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
        Drafting scope, timeline, and pricing…
      </div>
      <div className="space-y-3">
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-4/5" />
      </div>
      <div className="grid gap-4 pt-2 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-40 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-foreground/[0.06] ${className}`} />;
}

function Logo({ size = 20 }: { size?: number }) {
  return (
    <span
      className="flex items-center justify-center rounded-lg bg-accent text-white"
      style={{ width: size + 12, height: size + 12 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M12 2c3.5 2 5 5.5 5 9 0 2-.5 3.5-1.5 5l-3.5 4-3.5-4C7.5 14.5 7 13 7 11c0-3.5 1.5-7 5-9z" />
        <circle cx="12" cy="10" r="1.6" />
        <path d="M9 18l-2 4M15 18l2 4" />
      </svg>
    </span>
  );
}
