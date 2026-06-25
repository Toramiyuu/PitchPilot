import { z } from "zod";

/**
 * The structured proposal the model returns. Kept free of min/max/length
 * constraints so it is compatible with the Claude structured-outputs schema.
 */
export const ScopeItemSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const TimelinePhaseSchema = z.object({
  phase: z.string(),
  duration: z.string(),
  description: z.string(),
});

export const PricingTierSchema = z.object({
  name: z.string(),
  price: z.string(),
  summary: z.string(),
  features: z.array(z.string()),
  recommended: z.boolean(),
});

export const ProposalSchema = z.object({
  clientName: z.string(),
  projectTitle: z.string(),
  summary: z.string(),
  scope: z.array(ScopeItemSchema),
  deliverables: z.array(z.string()),
  timeline: z.array(TimelinePhaseSchema),
  pricingTiers: z.array(PricingTierSchema),
  nextSteps: z.string(),
});

export type Proposal = z.infer<typeof ProposalSchema>;

/** Tones the user can pick for the proposal voice. */
export const TONES = ["Professional", "Friendly", "Bold"] as const;

export const CURRENCIES = ["USD", "EUR", "GBP", "CAD", "AUD", "INR"] as const;

export const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CAD: "CA$",
  AUD: "A$",
  INR: "₹",
};

/** What the form sends to /api/generate. */
export const ProposalInputSchema = z.object({
  brief: z.string().min(12, "Add a sentence or two describing the project."),
  fromName: z.string().default(""),
  businessName: z.string().default(""),
  currency: z.enum(CURRENCIES).default("USD"),
  rateGuidance: z.string().default(""),
  tone: z.enum(TONES).default("Professional"),
});

export type ProposalInput = z.infer<typeof ProposalInputSchema>;

export const EMPTY_INPUT: ProposalInput = {
  brief: "",
  fromName: "",
  businessName: "",
  currency: "USD",
  rateGuidance: "",
  tone: "Professional",
};

export const SAMPLE_INPUT: ProposalInput = {
  brief:
    "Hey! We run a small specialty coffee brand and sell online. Our Shopify site looks dated and loads slowly, and barely anyone buys on mobile. We want a redesign of the homepage and product pages, a faster checkout, and an email signup that actually converts. Launch before the holiday season would be ideal. We have brand photos already but no real design system.",
  fromName: "Alex Rivera",
  businessName: "Rivera Studio",
  currency: "USD",
  rateGuidance: "Project-based, roughly $5k–9k range",
  tone: "Professional",
};
