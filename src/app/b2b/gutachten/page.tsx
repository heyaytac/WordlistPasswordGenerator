"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function GutachtenPage() {
  return (
    <div className="container-wide py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold">Gutachten</h1>
          <p className="text-[var(--neutral-500)] mt-1">
            Exportierte Rechtsanalysen und Gutachten-Entwürfe
          </p>
        </div>
        <Button variant="secondary">Neues Gutachten</Button>
      </div>

      <div className="grid gap-4">
        {/* Placeholder — populated from DB */}
        <Card>
          <CardHeader>
            <CardTitle>Noch keine Gutachten erstellt</CardTitle>
          </CardHeader>
          <p className="text-sm text-[var(--neutral-500)]">
            Starten Sie eine Anfrage im Dashboard und exportieren Sie die
            Analyse als Gutachten.
          </p>
        </Card>
      </div>
    </div>
  );
}
