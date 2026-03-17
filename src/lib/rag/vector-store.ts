/**
 * Vector store interface for PARAGRAF.AI
 * Supports Pinecone and Supabase pgvector.
 */

import { Pinecone } from "@pinecone-database/pinecone";
import type { LegalSource, LegalDomain } from "@/types";
import { embedText } from "./embeddings";

let pineconeClient: Pinecone | null = null;

function getPinecone(): Pinecone {
  if (!pineconeClient) {
    pineconeClient = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY!,
    });
  }
  return pineconeClient;
}

export interface VectorMatch {
  id: string;
  score: number;
  metadata: {
    law: LegalDomain;
    paragraph: string;
    absatz?: string;
    satz?: string;
    title: string;
    text: string;
  };
}

/**
 * Query the vector store for relevant legal texts.
 * Returns top-k most similar chunks.
 */
export async function queryLegalTexts(
  query: string,
  topK: number = 8,
  filter?: { law?: LegalDomain }
): Promise<LegalSource[]> {
  const { embedding } = await embedText(query);
  const pinecone = getPinecone();
  const index = pinecone.index(process.env.PINECONE_INDEX || "paragraf-laws");

  const queryFilter = filter?.law ? { law: { $eq: filter.law } } : undefined;

  const results = await index.query({
    vector: embedding,
    topK,
    includeMetadata: true,
    filter: queryFilter,
  });

  return (results.matches || []).map((match) => {
    const meta = match.metadata as VectorMatch["metadata"];
    return {
      law: meta.law,
      paragraph: meta.paragraph,
      absatz: meta.absatz,
      satz: meta.satz,
      title: meta.title,
      text: meta.text,
      similarity: match.score ?? 0,
    };
  });
}

/**
 * Upsert legal text chunks into the vector store.
 * Used by the embedding script.
 */
export async function upsertLegalChunks(
  chunks: Array<{
    id: string;
    embedding: number[];
    metadata: VectorMatch["metadata"];
  }>
): Promise<void> {
  const pinecone = getPinecone();
  const index = pinecone.index(process.env.PINECONE_INDEX || "paragraf-laws");

  // Pinecone supports batches of 100
  const batchSize = 100;
  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    await index.upsert(
      batch.map((chunk) => ({
        id: chunk.id,
        values: chunk.embedding,
        metadata: chunk.metadata,
      }))
    );
  }
}
