/**
 * Claude Opus 4 API integration for PARAGRAF.AI
 * Handles legal query processing with RAG context.
 */

import Anthropic from "@anthropic-ai/sdk";
import { retrieveContext } from "@/lib/rag/pipeline";
import {
  LEGAL_SYSTEM_PROMPT_B2B,
  LEGAL_SYSTEM_PROMPT_B2C,
  buildRAGPrompt,
} from "@/prompts/legal-system";
import type { ChatMessage, LegalSource, RiskLevel, LegalDomain } from "@/types";

const anthropic = new Anthropic();

interface LegalQueryOptions {
  mode: "b2b" | "b2c";
  query: string;
  conversationHistory?: ChatMessage[];
  law?: LegalDomain;
}

interface LegalQueryResult {
  content: string;
  sources: LegalSource[];
  riskLevel?: RiskLevel;
  tokensUsed: {
    input: number;
    output: number;
  };
}

/**
 * Process a legal query through the full RAG + Claude pipeline.
 */
export async function processLegalQuery(
  options: LegalQueryOptions
): Promise<LegalQueryResult> {
  const { mode, query, conversationHistory, law } = options;

  // 1. Retrieve relevant legal context via RAG
  const ragResult = await retrieveContext(query, { law });

  // 2. Select system prompt based on mode
  const systemPrompt =
    mode === "b2b" ? LEGAL_SYSTEM_PROMPT_B2B : LEGAL_SYSTEM_PROMPT_B2C;

  // 3. Build the full prompt with RAG context
  const fullPrompt = buildRAGPrompt(systemPrompt, ragResult.context, query);

  // 4. Build message history
  const messages: Anthropic.MessageParam[] = [];

  if (conversationHistory) {
    for (const msg of conversationHistory.slice(-10)) {
      messages.push({
        role: msg.role,
        content: msg.content,
      });
    }
  }

  messages.push({
    role: "user",
    content: query,
  });

  // 5. Call Claude Opus 4
  const response = await anthropic.messages.create({
    model: "claude-opus-4-20250514",
    max_tokens: 4096,
    system: fullPrompt,
    messages,
  });

  const content =
    response.content[0].type === "text" ? response.content[0].text : "";

  // 6. Extract risk level for B2C (from content analysis)
  let riskLevel: RiskLevel | undefined;
  if (mode === "b2c") {
    riskLevel = extractRiskLevel(content);
  }

  return {
    content,
    sources: ragResult.sources,
    riskLevel,
    tokensUsed: {
      input: response.usage.input_tokens,
      output: response.usage.output_tokens,
    },
  };
}

/**
 * Stream a legal query response.
 */
export async function streamLegalQuery(
  options: LegalQueryOptions
): Promise<AsyncIterable<string>> {
  const { mode, query, conversationHistory, law } = options;

  const ragResult = await retrieveContext(query, { law });
  const systemPrompt =
    mode === "b2b" ? LEGAL_SYSTEM_PROMPT_B2B : LEGAL_SYSTEM_PROMPT_B2C;
  const fullPrompt = buildRAGPrompt(systemPrompt, ragResult.context, query);

  const messages: Anthropic.MessageParam[] = [];
  if (conversationHistory) {
    for (const msg of conversationHistory.slice(-10)) {
      messages.push({ role: msg.role, content: msg.content });
    }
  }
  messages.push({ role: "user", content: query });

  const stream = anthropic.messages.stream({
    model: "claude-opus-4-20250514",
    max_tokens: 4096,
    system: fullPrompt,
    messages,
  });

  return stream.on("text", () => {});
}

function extractRiskLevel(content: string): RiskLevel {
  if (content.includes("🔴") || content.includes("ROT") || content.includes("HOCH")) {
    return "hoch";
  }
  if (content.includes("🟡") || content.includes("GELB") || content.includes("MITTEL")) {
    return "mittel";
  }
  return "niedrig";
}
