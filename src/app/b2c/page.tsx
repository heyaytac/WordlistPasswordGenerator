"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { CaseCategory } from "@/types";

const categories: { value: CaseCategory; label: string; description: string }[] = [
  {
    value: "mietrecht",
    label: "Mietrecht",
    description: "Mieterhöhung, Kündigung, Kaution, Mängel",
  },
  {
    value: "arbeitsrecht",
    label: "Arbeitsrecht",
    description: "Kündigung, Abfindung, Zeugnis, Gehalt",
  },
  {
    value: "kaufrecht",
    label: "Kaufrecht",
    description: "Gewährleistung, Widerruf, Mangel, Umtausch",
  },
  {
    value: "schadensersatz",
    label: "Schadensersatz",
    description: "Unfall, Sachschaden, Schmerzensgeld",
  },
  {
    value: "steuerrecht",
    label: "Steuerrecht",
    description: "Einkommensteuer, Umsatzsteuer, Einspruch",
  },
  {
    value: "verwaltungsrecht",
    label: "Verwaltungsrecht",
    description: "Bescheide, Widerspruch, Genehmigungen",
  },
  {
    value: "sonstiges",
    label: "Andere Frage",
    description: "Allgemeine Rechtsfrage stellen",
  },
];

export default function B2CHome() {
  const [selected, setSelected] = useState<CaseCategory | null>(null);

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--surface-raised)]">
        <div className="container-wide flex items-center justify-between py-4">
          <h1 className="text-xl font-serif font-bold text-[var(--neutral-950)]">
            <span className="text-[var(--brand-primary)]">{String.fromCodePoint(0xa7)}</span>{" "}
            Paragraf.ai
          </h1>
          <div className="flex items-center gap-4">
            <a
              href="/b2b/dashboard"
              className="text-sm text-[var(--neutral-500)] hover:text-[var(--neutral-900)]"
            >
              Für Anwälte
            </a>
            <Button size="sm">Anmelden</Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container-narrow py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif font-bold text-balance">
            Ihre Rechtsfrage, verständlich beantwortet
          </h2>
          <p className="text-[var(--neutral-500)] mt-3 text-lg">
            Wählen Sie Ihr Thema und erhalten Sie eine erste Einschätzung
            — kostenlos und unverbindlich.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelected(cat.value)}
              className={`text-left p-4 rounded-[var(--radius-lg)] border transition-all ${
                selected === cat.value
                  ? "border-[var(--brand-primary)] bg-[var(--brand-lighter)] shadow-[var(--shadow-md)]"
                  : "border-[var(--border)] bg-[var(--surface-raised)] hover:border-[var(--neutral-300)] hover:shadow-[var(--shadow-sm)]"
              }`}
            >
              <p className="font-medium text-[var(--neutral-900)]">
                {cat.label}
              </p>
              <p className="text-sm text-[var(--neutral-500)] mt-0.5">
                {cat.description}
              </p>
            </button>
          ))}
        </div>

        {selected && (
          <div className="mt-8 text-center">
            <Button
              size="lg"
              onClick={() => {
                window.location.href = `/b2c/wizard?category=${selected}`;
              }}
            >
              Weiter zur Frage
            </Button>
          </div>
        )}

        {/* Disclaimer */}
        <p className="text-xs text-[var(--neutral-400)] text-center mt-12 max-w-lg mx-auto">
          Paragraf.ai bietet allgemeine Rechtsinformationen, keine
          Rechtsberatung im Sinne des RDG. Für verbindliche Rechtsberatung
          wenden Sie sich an eine zugelassene Rechtsanwältin / einen
          zugelassenen Rechtsanwalt.
        </p>
      </main>
    </div>
  );
}
