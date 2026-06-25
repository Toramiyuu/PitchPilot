"use client";

import { useState } from "react";
import type { Proposal } from "@/lib/types";
import { proposalToMarkdown } from "@/lib/markdown";

type Props = {
  proposal: Proposal;
  source: "ai" | "mock";
};

export default function ProposalView({ proposal, source }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(proposalToMarkdown(proposal));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can fail in some browsers/contexts — fail quietly.
    }
  }

  return (
    <article className="rise flex flex-col gap-8">
      {/* Header */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2">
            <Badge source={source} />
          </div>
          <h2 className="text-2xl font-semibold leading-tight tracking-tight text-foreground">
            {proposal.projectTitle}
          </h2>
          <p className="mt-1 text-sm text-muted">
            Prepared for{" "}
            <span className="font-medium text-foreground">{proposal.clientName}</span>
          </p>
        </div>
        <button
          onClick={copy}
          className="shrink-0 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent-ink"
        >
          {copied ? "Copied ✓" : "Copy as Markdown"}
        </button>
      </header>

      {/* Overview */}
      <Section title="Overview">
        <p className="text-[15px] leading-relaxed text-foreground/90">
          {proposal.summary}
        </p>
      </Section>

      {/* Scope */}
      <Section title="Scope of work">
        <div className="grid gap-3 sm:grid-cols-2">
          {proposal.scope.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Deliverables */}
      <Section title="Deliverables">
        <ul className="grid gap-2 sm:grid-cols-2">
          {proposal.deliverables.map((d, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/90">
              <Check />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Timeline */}
      <Section title="Timeline">
        <ol className="relative ml-1.5 border-l border-border">
          {proposal.timeline.map((phase, i) => (
            <li key={i} className="mb-5 ml-5 last:mb-0">
              <span className="absolute -left-[7px] mt-1 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background" />
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h4 className="text-sm font-semibold text-foreground">{phase.phase}</h4>
                <span className="text-xs font-medium text-accent-ink">{phase.duration}</span>
              </div>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">
                {phase.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Pricing */}
      <Section title="Investment">
        <div className="grid gap-4 md:grid-cols-3">
          {proposal.pricingTiers.map((tier, i) => (
            <div
              key={i}
              className={`relative flex flex-col rounded-2xl border p-5 ${
                tier.recommended
                  ? "border-accent bg-surface shadow-[0_16px_40px_-24px_var(--ring)]"
                  : "border-border bg-surface"
              }`}
            >
              {tier.recommended && (
                <span className="absolute -top-2.5 left-5 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                  Recommended
                </span>
              )}
              <h4 className="text-sm font-semibold text-foreground">{tier.name}</h4>
              <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
                {tier.price}
              </p>
              <p className="mt-1 text-sm text-muted">{tier.summary}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-foreground/90">
                    <Check />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Next steps */}
      <Section title="Next steps">
        <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 text-[15px] leading-relaxed text-foreground/90">
          {proposal.nextSteps}
        </div>
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
        {title}
      </h3>
      {children}
    </section>
  );
}

function Badge({ source }: { source: "ai" | "mock" }) {
  if (source === "mock") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted">
        Sample · add an API key for tailored output
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent-ink">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      Generated with Claude
    </span>
  );
}

function Check() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}
