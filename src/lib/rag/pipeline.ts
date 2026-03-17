/**
 * RAG Pipeline for PARAGRAF.AI
 *
 * Query → Embedding → Similarity Search → Context Assembly → Claude Opus 4
 */

import type { LegalSource, LegalDomain, RAGResult } from "@/types";
import { queryLegalTexts } from "./vector-store";

const MAX_CONTEXT_TOKENS = 4000;

/**
 * Assemble context from retrieved legal sources.
 * Formats sources into a structured context string for the LLM.
 */
function assembleContext(sources: LegalSource[]): string {
  return sources
    .map((source, i) => {
      const ref = [
        `§ ${source.paragraph}`,
        source.absatz ? `Abs. ${source.absatz}` : null,
        source.satz ? `S. ${source.satz}` : null,
        source.law,
      ]
        .filter(Boolean)
        .join(" ");

      return `[Quelle ${i + 1}] ${ref}\n${source.title}\n${source.text}`;
    })
    .join("\n\n---\n\n");
}

/**
 * Estimate token count (rough: 1 token ≈ 4 chars for German text).
 */
function estimateTokens(text: string): number {
  return Math.ceil(text.length / 3.5);
}

/**
 * Trim sources to fit within token budget.
 */
function trimSourcesToFit(
  sources: LegalSource[],
  maxTokens: number
): LegalSource[] {
  const result: LegalSource[] = [];
  let totalTokens = 0;

  for (const source of sources) {
    const sourceTokens = estimateTokens(source.text);
    if (totalTokens + sourceTokens > maxTokens) break;
    result.push(source);
    totalTokens += sourceTokens;
  }

  return result;
}

/**
 * Full RAG retrieval: query → embed → search → assemble context.
 */
export async function retrieveContext(
  query: string,
  options?: {
    topK?: number;
    law?: LegalDomain;
    maxContextTokens?: number;
  }
): Promise<RAGResult> {
  const topK = options?.topK ?? 8;
  const maxTokens = options?.maxContextTokens ?? MAX_CONTEXT_TOKENS;

  const sources = await queryLegalTexts(query, topK, {
    law: options?.law,
  });

  const trimmedSources = trimSourcesToFit(sources, maxTokens);
  const context = assembleContext(trimmedSources);

  return {
    sources: trimmedSources,
    context,
  };
}
