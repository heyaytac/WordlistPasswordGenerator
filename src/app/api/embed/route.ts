import { NextRequest, NextResponse } from "next/server";
import { embedText } from "@/lib/rag/embeddings";

/**
 * Debug endpoint for testing embeddings.
 * Protected — should only be accessible in development.
 */
export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 403 });
  }

  try {
    const { text } = await request.json();
    const result = await embedText(text);
    return NextResponse.json({
      dimensions: result.embedding.length,
      tokens: result.tokens,
      preview: result.embedding.slice(0, 5),
    });
  } catch (error) {
    console.error("Embedding error:", error);
    return NextResponse.json(
      { error: "Embedding failed" },
      { status: 500 }
    );
  }
}
