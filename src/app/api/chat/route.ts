import { NextRequest, NextResponse } from "next/server";
import { processLegalQuery } from "@/lib/legal/claude";
import type { LegalDomain } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, mode, law, conversationHistory } = body;

    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { error: "Query is required" },
        { status: 400 }
      );
    }

    if (!mode || !["b2b", "b2c"].includes(mode)) {
      return NextResponse.json(
        { error: "Mode must be 'b2b' or 'b2c'" },
        { status: 400 }
      );
    }

    // TODO: Auth check via Clerk
    // TODO: Usage/rate limit check

    const result = await processLegalQuery({
      mode,
      query,
      law: law as LegalDomain | undefined,
      conversationHistory: conversationHistory ?? [],
    });

    return NextResponse.json({
      content: result.content,
      sources: result.sources,
      riskLevel: result.riskLevel,
      tokensUsed: result.tokensUsed,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Interner Fehler. Bitte versuchen Sie es erneut." },
      { status: 500 }
    );
  }
}
