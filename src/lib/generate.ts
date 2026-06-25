import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import {
  ProposalSchema,
  CURRENCY_SYMBOLS,
  type Proposal,
  type ProposalInput,
} from "./types";

// Default to the most capable Opus model; override with PITCHPILOT_MODEL
// (e.g. set it to "claude-sonnet-4-6" to trade some quality for lower cost).
const MODEL = process.env.PITCHPILOT_MODEL ?? "claude-opus-4-8";

const SYSTEM_PROMPT = `You are a senior independent consultant and an expert proposal writer. \
Turn the user's raw project brief into a polished, client-ready proposal that wins the deal.

Guidelines:
- Be specific and concrete. Reference real details from the brief; avoid filler and generic platitudes.
- If the client name or a project title isn't stated, infer a sensible one from the brief.
- Write an executive summary that shows you understood the client's actual problem and the outcome they want.
- Break the work into a realistic scope (3-6 items), concrete deliverables, and a phased timeline.
- Produce exactly three pricing tiers (for example Essential / Professional / Premium), with realistic, \
well-justified prices in the requested currency. Mark the middle tier as the recommended one. \
Anchor the prices to the user's rate guidance when provided.
- End with a short, confident next-steps / call-to-action.
- Match the requested tone. Keep it sharp and readable — quality over length.`;

function userPrompt(input: ProposalInput): string {
  const symbol = CURRENCY_SYMBOLS[input.currency] ?? input.currency;
  const lines = [
    `Project brief:\n"""${input.brief.trim()}"""`,
    "",
    `Proposal is from: ${input.businessName || input.fromName || "an independent consultant"}`,
    input.fromName ? `Primary contact: ${input.fromName}` : "",
    `Currency: ${input.currency} (${symbol})`,
    input.rateGuidance ? `Rate / budget guidance: ${input.rateGuidance}` : "",
    `Tone: ${input.tone}`,
  ].filter(Boolean);
  return lines.join("\n");
}

export type GenerateResult = {
  proposal: Proposal;
  source: "ai" | "mock";
};

export async function generateProposal(
  input: ProposalInput,
): Promise<GenerateResult> {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  // No key yet? Return a realistic sample so the "magic moment" works on first run.
  if (!apiKey) {
    return { proposal: mockProposal(input), source: "mock" };
  }

  const client = new Anthropic({ apiKey });
  const message = await client.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    thinking: { type: "adaptive" },
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userPrompt(input) }],
    output_config: { format: zodOutputFormat(ProposalSchema) },
  });

  const proposal = message.parsed_output;
  if (!proposal) {
    throw new Error("The model didn't return a structured proposal. Try again.");
  }
  return { proposal, source: "ai" };
}

/** Deterministic, brief-aware sample used when no API key is configured. */
export function mockProposal(input: ProposalInput): Proposal {
  const symbol = CURRENCY_SYMBOLS[input.currency] ?? "";
  const from = input.businessName || input.fromName || "Your Studio";
  const price = (n: number) => `${symbol}${n.toLocaleString("en-US")}`;

  return {
    clientName: "Prospective Client",
    projectTitle: "Website Redesign & Conversion Overhaul",
    summary:
      `Thanks for sharing the brief. Based on what you described, the core opportunity is to turn a dated, ` +
      `slow experience into a fast, mobile-first storefront that actually converts. ${from} will redesign the ` +
      `key pages, streamline checkout, and put a high-converting email capture in place — shipped in time for your ` +
      `target launch. (This is a sample proposal — add your ANTHROPIC_API_KEY to generate one tailored to each brief.)`,
    scope: [
      {
        title: "Discovery & design direction",
        description:
          "Audit the current site, clarify goals and success metrics, and lock a visual direction from your existing brand assets.",
      },
      {
        title: "Homepage & product page redesign",
        description:
          "Design and build responsive, mobile-first pages focused on clarity, speed, and a clear path to purchase.",
      },
      {
        title: "Checkout & performance",
        description:
          "Streamline the checkout flow and tune performance (images, scripts, Core Web Vitals) for fast loads on mobile.",
      },
      {
        title: "Email capture that converts",
        description:
          "Add a tested signup flow with an incentive and a welcome sequence outline to grow the list from day one.",
      },
    ],
    deliverables: [
      "Redesigned, responsive homepage and product page templates",
      "A reusable mini design system (type, color, components)",
      "Streamlined checkout flow",
      "Email capture + welcome sequence outline",
      "Performance pass with before/after metrics",
    ],
    timeline: [
      {
        phase: "Phase 1 — Discovery & direction",
        duration: "Week 1",
        description: "Audit, goals, and an approved visual direction.",
      },
      {
        phase: "Phase 2 — Design",
        duration: "Weeks 2-3",
        description: "Homepage and product page designs, reviewed and refined with you.",
      },
      {
        phase: "Phase 3 — Build & launch",
        duration: "Weeks 4-5",
        description: "Development, checkout + performance work, QA, and launch.",
      },
    ],
    pricingTiers: [
      {
        name: "Essential",
        price: price(5000),
        summary: "Homepage + product page redesign and launch.",
        features: [
          "Homepage & product page redesign",
          "Mobile-first responsive build",
          "Basic performance pass",
          "2 rounds of revisions",
        ],
        recommended: false,
      },
      {
        name: "Professional",
        price: price(7500),
        summary: "The full conversion overhaul — recommended.",
        features: [
          "Everything in Essential",
          "Streamlined checkout flow",
          "Email capture + welcome sequence",
          "Mini design system",
          "Before/after performance metrics",
        ],
        recommended: true,
      },
      {
        name: "Premium",
        price: price(9500),
        summary: "Maximum impact with extra polish and support.",
        features: [
          "Everything in Professional",
          "Additional landing page",
          "A/B test setup on the hero",
          "30 days of post-launch support",
        ],
        recommended: false,
      },
    ],
    nextSteps:
      "If the Professional tier looks right, reply to lock in your start date and I'll send a short agreement and a single deposit invoice to kick things off.",
  };
}
