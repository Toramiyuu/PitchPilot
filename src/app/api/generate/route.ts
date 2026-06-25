import { NextResponse } from "next/server";
import { ProposalInputSchema } from "@/lib/types";
import { generateProposal } from "@/lib/generate";

// The Anthropic SDK needs the Node runtime (not Edge).
export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = ProposalInputSchema.safeParse(body);
  if (!parsed.success) {
    const first =
      parsed.error.issues[0]?.message ?? "Please check the form and try again.";
    return NextResponse.json({ error: first }, { status: 400 });
  }

  try {
    const result = await generateProposal(parsed.data);
    return NextResponse.json(result);
  } catch (err) {
    console.error("[generate] failed:", err);
    const message =
      err instanceof Error ? err.message : "Something went wrong generating the proposal.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
