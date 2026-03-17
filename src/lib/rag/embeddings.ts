/**
 * Embedding service for PARAGRAF.AI
 * Uses Voyage AI (voyage-3) for German legal text embeddings.
 * Fallback: OpenAI text-embedding-3-small
 */

const VOYAGE_API_URL = "https://api.voyageai.com/v1/embeddings";

export interface EmbeddingResult {
  embedding: number[];
  tokens: number;
}

export async function embedText(text: string): Promise<EmbeddingResult> {
  const apiKey = process.env.VOYAGE_API_KEY;
  if (!apiKey) {
    throw new Error("VOYAGE_API_KEY is not set");
  }

  const response = await fetch(VOYAGE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      input: text,
      model: "voyage-3",
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Voyage AI embedding failed: ${error}`);
  }

  const data = await response.json();
  return {
    embedding: data.data[0].embedding,
    tokens: data.usage.total_tokens,
  };
}

export async function embedBatch(
  texts: string[]
): Promise<EmbeddingResult[]> {
  const apiKey = process.env.VOYAGE_API_KEY;
  if (!apiKey) {
    throw new Error("VOYAGE_API_KEY is not set");
  }

  // Voyage AI supports batch of up to 128 texts
  const batchSize = 128;
  const results: EmbeddingResult[] = [];

  for (let i = 0; i < texts.length; i += batchSize) {
    const batch = texts.slice(i, i + batchSize);
    const response = await fetch(VOYAGE_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        input: batch,
        model: "voyage-3",
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Voyage AI batch embedding failed: ${error}`);
    }

    const data = await response.json();
    for (const item of data.data) {
      results.push({
        embedding: item.embedding,
        tokens: data.usage.total_tokens,
      });
    }
  }

  return results;
}
