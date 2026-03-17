/**
 * PARAGRAF.AI — Law Embedding Script
 *
 * Chunks and embeds German federal laws into the Pinecone vector store.
 *
 * Usage: npx tsx scripts/embed-laws.ts
 *
 * Data sources:
 * - gesetze-im-internet.de (official, free, XML/HTML)
 * - rechtsinformationsportal.de
 *
 * Chunk strategy:
 * - 500-1000 tokens per chunk
 * - 100 token overlap
 * - Each chunk preserves § number and law reference
 */

import { embedBatch } from "../src/lib/rag/embeddings";
import { upsertLegalChunks } from "../src/lib/rag/vector-store";
import type { LegalDomain } from "../src/types";

interface LawChunk {
  id: string;
  law: LegalDomain;
  paragraph: string;
  absatz?: string;
  title: string;
  text: string;
}

const CHUNK_SIZE = 800; // target tokens
const CHUNK_OVERLAP = 100; // overlap tokens
const CHARS_PER_TOKEN = 3.5; // German text estimate

/**
 * Split a paragraph text into overlapping chunks.
 */
function chunkText(text: string, chunkSize: number, overlap: number): string[] {
  const charChunkSize = Math.round(chunkSize * CHARS_PER_TOKEN);
  const charOverlap = Math.round(overlap * CHARS_PER_TOKEN);

  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + charChunkSize, text.length);
    chunks.push(text.slice(start, end));
    start = end - charOverlap;
    if (start >= text.length) break;
  }

  return chunks;
}

/**
 * Parse a law text file into structured chunks.
 * Expected format: Each paragraph starts with "§ [number]"
 */
function parseLawText(rawText: string, law: LegalDomain): LawChunk[] {
  const paragraphRegex = /§\s*(\d+[a-z]?)\s+(.+?)(?=§\s*\d|$)/gs;
  const chunks: LawChunk[] = [];

  let match;
  while ((match = paragraphRegex.exec(rawText)) !== null) {
    const paragraphNum = match[1];
    const fullText = match[2].trim();

    // Extract title (first line)
    const lines = fullText.split("\n");
    const title = lines[0].trim();
    const bodyText = lines.slice(1).join("\n").trim();

    // Chunk the body text
    const textChunks = chunkText(bodyText || fullText, CHUNK_SIZE, CHUNK_OVERLAP);

    textChunks.forEach((chunk, i) => {
      chunks.push({
        id: `${law}-${paragraphNum}-${i}`,
        law,
        paragraph: paragraphNum,
        title,
        text: `§ ${paragraphNum} ${law} — ${title}\n\n${chunk}`,
      });
    });
  }

  return chunks;
}

async function main() {
  console.log("=== PARAGRAF.AI Law Embedding Script ===\n");

  // In production, these would be loaded from files or APIs
  // For MVP, provide instructions to download law texts
  console.log("To embed laws, place law text files in ./data/laws/:");
  console.log("  - bgb.txt (Bürgerliches Gesetzbuch)");
  console.log("  - estg.txt (Einkommensteuergesetz)");
  console.log("  - ustg.txt (Umsatzsteuergesetz)");
  console.log("  - gewstg.txt (Gewerbesteuergesetz)");
  console.log("  - ao.txt (Abgabenordnung)");
  console.log("  - vwvfg.txt (Verwaltungsverfahrensgesetz)");
  console.log("  - vwgo.txt (Verwaltungsgerichtsordnung)");
  console.log("\nSource: https://www.gesetze-im-internet.de/\n");

  // Example: embedding a single law
  const fs = await import("fs");
  const path = await import("path");

  const lawFiles: { file: string; law: LegalDomain }[] = [
    { file: "bgb.txt", law: "BGB" },
    { file: "estg.txt", law: "EStG" },
    { file: "ustg.txt", law: "UStG" },
    { file: "gewstg.txt", law: "GewStG" },
    { file: "ao.txt", law: "AO" },
    { file: "vwvfg.txt", law: "VwVfG" },
    { file: "vwgo.txt", law: "VwGO" },
  ];

  const dataDir = path.join(process.cwd(), "data", "laws");

  for (const { file, law } of lawFiles) {
    const filePath = path.join(dataDir, file);

    if (!fs.existsSync(filePath)) {
      console.log(`Skipping ${law}: ${file} not found`);
      continue;
    }

    console.log(`Processing ${law}...`);
    const rawText = fs.readFileSync(filePath, "utf-8");
    const chunks = parseLawText(rawText, law);
    console.log(`  ${chunks.length} chunks created`);

    // Embed in batches
    const texts = chunks.map((c) => c.text);
    const embeddings = await embedBatch(texts);
    console.log(`  ${embeddings.length} embeddings generated`);

    // Upsert to vector store
    const vectorChunks = chunks.map((chunk, i) => ({
      id: chunk.id,
      embedding: embeddings[i].embedding,
      metadata: {
        law: chunk.law,
        paragraph: chunk.paragraph,
        absatz: chunk.absatz,
        title: chunk.title,
        text: chunk.text,
      },
    }));

    await upsertLegalChunks(vectorChunks);
    console.log(`  Upserted to vector store\n`);
  }

  console.log("Done!");
}

main().catch(console.error);
