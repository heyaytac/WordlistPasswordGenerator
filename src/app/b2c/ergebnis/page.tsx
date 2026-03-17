"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RDGDisclaimer } from "@/components/landing/disclaimer";

export default function ErgebnisPage() {
  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <header className="border-b border-[var(--border)] bg-[var(--surface-raised)]">
        <div className="container-narrow py-4 flex items-center justify-between">
          <a
            href="/b2c"
            className="text-sm text-[var(--neutral-500)] hover:text-[var(--neutral-900)]"
          >
            &larr; Zurück
          </a>
          <span className="text-sm font-medium">Ihre Ersteinschätzung</span>
        </div>
      </header>

      <main className="container-narrow py-8 space-y-6">
        <Card>
          <p className="text-sm text-[var(--neutral-500)] mb-4">
            Für eine vollständige Beratung und Durchsetzung Ihrer Ansprüche
            empfehlen wir die Beratung durch einen spezialisierten Fachanwalt.
          </p>
          <Button size="lg" className="w-full">
            Fachanwalt finden
          </Button>
          <p className="text-xs text-[var(--neutral-400)] mt-2 text-center">
            Kostenlose Vermittlung an spezialisierte Kanzleien
          </p>
        </Card>

        <RDGDisclaimer />
      </main>
    </div>
  );
}
