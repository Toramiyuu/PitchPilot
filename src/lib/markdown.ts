import type { Proposal } from "./types";

/** Render a proposal as clean Markdown for copy / paste / export. */
export function proposalToMarkdown(p: Proposal): string {
  const out: string[] = [];

  out.push(`# ${p.projectTitle}`);
  out.push(`**Prepared for:** ${p.clientName}`);
  out.push("");
  out.push("## Overview");
  out.push(p.summary);

  out.push("");
  out.push("## Scope of work");
  for (const item of p.scope) {
    out.push(`- **${item.title}** — ${item.description}`);
  }

  out.push("");
  out.push("## Deliverables");
  for (const d of p.deliverables) {
    out.push(`- ${d}`);
  }

  out.push("");
  out.push("## Timeline");
  for (const phase of p.timeline) {
    out.push(`- **${phase.phase}** (${phase.duration}) — ${phase.description}`);
  }

  out.push("");
  out.push("## Investment");
  for (const tier of p.pricingTiers) {
    const flag = tier.recommended ? " — _recommended_" : "";
    out.push(`### ${tier.name} · ${tier.price}${flag}`);
    out.push(tier.summary);
    for (const f of tier.features) {
      out.push(`- ${f}`);
    }
    out.push("");
  }

  out.push("## Next steps");
  out.push(p.nextSteps);

  return out.join("\n");
}
