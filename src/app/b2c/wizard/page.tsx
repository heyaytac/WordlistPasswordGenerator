"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ChatInterface } from "@/components/chat/chat-interface";
import { Button } from "@/components/ui/button";

const categoryLabels: Record<string, string> = {
  mietrecht: "Mietrecht",
  arbeitsrecht: "Arbeitsrecht",
  kaufrecht: "Kaufrecht",
  schadensersatz: "Schadensersatz",
  steuerrecht: "Steuerrecht",
  verwaltungsrecht: "Verwaltungsrecht",
  sonstiges: "Allgemeine Frage",
};

function WizardContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "sonstiges";
  const [started, setStarted] = useState(false);

  const categoryLabel = categoryLabels[category] ?? "Rechtsfrage";

  if (!started) {
    return (
      <div className="min-h-screen bg-[var(--surface)] flex items-center justify-center">
        <div className="container-narrow text-center">
          <p className="text-sm text-[var(--brand-primary)] font-medium mb-2">
            {categoryLabel}
          </p>
          <h1 className="text-3xl font-serif font-bold mb-4">
            Beschreiben Sie Ihre Situation
          </h1>
          <p className="text-[var(--neutral-500)] mb-8 max-w-md mx-auto">
            Schildern Sie in eigenen Worten, was passiert ist. Je genauer
            Sie beschreiben, desto besser kann unsere KI Ihnen helfen.
          </p>
          <Button size="lg" onClick={() => setStarted(true)}>
            Jetzt starten
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <header className="border-b border-[var(--border)] bg-[var(--surface-raised)] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a
            href="/b2c"
            className="text-[var(--neutral-400)] hover:text-[var(--neutral-900)]"
          >
            &larr;
          </a>
          <span className="text-sm font-medium text-[var(--neutral-900)]">
            {categoryLabel}
          </span>
        </div>
        <span className="text-xs text-[var(--neutral-400)]">
          Allgemeine Rechtsinformation
        </span>
      </header>
      <div className="flex-1">
        <ChatInterface
          mode="b2c"
          placeholder="Beschreiben Sie Ihre Situation in eigenen Worten..."
        />
      </div>
    </div>
  );
}

export default function WizardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-[var(--neutral-400)]">
          Laden...
        </div>
      }
    >
      <WizardContent />
    </Suspense>
  );
}
