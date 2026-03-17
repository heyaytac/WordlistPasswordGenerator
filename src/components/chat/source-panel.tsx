"use client";

import type { LegalSource } from "@/types";

interface SourcePanelProps {
  sources: LegalSource[];
  onClose: () => void;
}

export function SourcePanel({ sources, onClose }: SourcePanelProps) {
  return (
    <div className="w-80 border-l border-[var(--border)] bg-[var(--surface-overlay)] overflow-y-auto">
      <div className="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--neutral-900)]">
          Rechtsquellen
        </h3>
        <button
          onClick={onClose}
          className="text-[var(--neutral-400)] hover:text-[var(--neutral-900)] text-lg leading-none"
          aria-label="Quellen schließen"
        >
          &times;
        </button>
      </div>

      <div className="p-4 space-y-3">
        {sources.map((source, i) => {
          const ref = [
            `\u00A7 ${source.paragraph}`,
            source.absatz ? `Abs. ${source.absatz}` : null,
            source.satz ? `S. ${source.satz}` : null,
            source.law,
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div
              key={`${source.law}-${source.paragraph}-${i}`}
              className="p-3 bg-[var(--surface-raised)] border border-[var(--border)] rounded-[var(--radius-md)]"
            >
              <p className="text-xs font-mono text-[var(--brand-primary)] font-semibold mb-1">
                {ref}
              </p>
              <p className="text-xs font-medium text-[var(--neutral-700)] mb-1">
                {source.title}
              </p>
              <p className="text-xs text-[var(--neutral-500)] line-clamp-4">
                {source.text}
              </p>
              <p className="text-[10px] text-[var(--neutral-400)] mt-1">
                Relevanz: {Math.round(source.similarity * 100)}%
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
