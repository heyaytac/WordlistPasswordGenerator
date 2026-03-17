"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--surface)]">
      {/* Nav */}
      <nav className="border-b border-[var(--border)] bg-[var(--surface-raised)]">
        <div className="container-wide flex items-center justify-between py-4">
          <h1 className="text-xl font-serif font-bold">
            <span className="text-[var(--brand-primary)]">{String.fromCodePoint(0xa7)}</span>{" "}
            Paragraf.ai
          </h1>
          <div className="flex items-center gap-6">
            <a href="#b2b" className="text-sm text-[var(--neutral-600)] hover:text-[var(--neutral-900)]">
              Für Kanzleien
            </a>
            <a href="#b2c" className="text-sm text-[var(--neutral-600)] hover:text-[var(--neutral-900)]">
              Für Verbraucher
            </a>
            <a href="#pricing" className="text-sm text-[var(--neutral-600)] hover:text-[var(--neutral-900)]">
              Preise
            </a>
            <Button size="sm" variant="secondary" onClick={() => window.location.href = "/auth/sign-in"}>
              Anmelden
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container-narrow py-20 text-center">
        <p className="text-sm font-medium text-[var(--brand-primary)] mb-4 tracking-wide uppercase">
          KI-gestützte Rechtsplattform
        </p>
        <h2 className="text-5xl font-serif font-bold leading-tight text-balance">
          Deutsches Recht,{" "}
          <span className="text-[var(--brand-primary)]">intelligent analysiert</span>
        </h2>
        <p className="text-xl text-[var(--neutral-500)] mt-6 max-w-2xl mx-auto text-balance">
          Paragraf.ai nutzt das gesamte Bundesrecht als RAG-Wissensbasis und
          liefert juristische Analysen auf Volljuristen-Niveau — für Kanzleien
          und Verbraucher.
        </p>
        <div className="flex items-center justify-center gap-4 mt-10">
          <Button size="lg" onClick={() => window.location.href = "/b2b/dashboard"}>
            Für Kanzleien starten
          </Button>
          <Button size="lg" variant="secondary" onClick={() => window.location.href = "/b2c"}>
            Rechtsfrage stellen
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="container-wide py-16 border-t border-[var(--border)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <p className="text-2xl mb-3 font-serif text-[var(--brand-primary)]">{String.fromCodePoint(0xa7)}</p>
            <h3 className="text-lg font-serif font-semibold mb-2">RAG-Grounded</h3>
            <p className="text-sm text-[var(--neutral-500)]">
              Alle 2.385 BGB-Paragraphen + EStG, UStG, GewStG, AO, VwVfG, VwGO
              als Vektordatenbank. Keine Halluzinationen — nur echte Normen.
            </p>
          </Card>
          <Card>
            <p className="text-2xl mb-3">&#9878;</p>
            <h3 className="text-lg font-serif font-semibold mb-2">Gutachtenstil</h3>
            <p className="text-sm text-[var(--neutral-500)]">
              Obersatz, Definition, Subsumtion, Ergebnis — wie im Studium
              gelernt. Exakte Normverweise mit Absatz und Satz.
            </p>
          </Card>
          <Card>
            <p className="text-2xl mb-3">&#128274;</p>
            <h3 className="text-lg font-serif font-semibold mb-2">RDG-konform</h3>
            <p className="text-sm text-[var(--neutral-500)]">
              B2B als Recherche-Tool (kein RDG-Problem). B2C als
              Rechtsinformation mit klarem Disclaimer. Kanzlei-Partnership
              für volle Beratung.
            </p>
          </Card>
        </div>
      </section>

      {/* B2B Section */}
      <section id="b2b" className="container-wide py-16 border-t border-[var(--border)]">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-[var(--brand-primary)] mb-2">Für Kanzleien</p>
            <h3 className="text-3xl font-serif font-bold mb-4">
              Ihr juristischer Recherche-Assistent
            </h3>
            <ul className="space-y-3 text-[var(--neutral-600)]">
              <li className="flex items-start gap-2">
                <span className="text-[var(--success)] mt-0.5">&#10003;</span>
                Volltextsuche über das gesamte Bundesrecht
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--success)] mt-0.5">&#10003;</span>
                Gutachten-Entwürfe im Gutachtenstil
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--success)] mt-0.5">&#10003;</span>
                Automatische Fristenprüfung
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--success)] mt-0.5">&#10003;</span>
                Export als DOCX/PDF
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--success)] mt-0.5">&#10003;</span>
                Multi-Seat für Kanzleien
              </li>
            </ul>
          </div>
          <Card className="bg-[var(--neutral-950)] border-[var(--neutral-800)]" padding="lg">
            <div className="text-[var(--neutral-400)] font-mono text-sm space-y-2">
              <p className="text-[var(--neutral-500)]">// Beispiel-Anfrage</p>
              <p className="text-white">
                &gt; Verjährungsfrist für Kaufpreisanspruch, Kaufvertrag vom
                15.03.2023, keine Hemmung
              </p>
              <p className="text-[var(--brand-light)] mt-4">
                Die regelmäßige Verjährungsfrist beträgt gemäß <span className="text-[var(--accent-gold)]">§ 195 BGB</span> drei
                Jahre. Der Anspruch aus <span className="text-[var(--accent-gold)]">§ 433 Abs. 2 BGB</span> verjährt
                gemäß <span className="text-[var(--accent-gold)]">§ 199 Abs. 1 BGB</span> mit Ablauf des 31.12.2026...
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container-wide py-16 border-t border-[var(--border)]">
        <h3 className="text-3xl font-serif font-bold text-center mb-4">Transparente Preise</h3>
        <p className="text-[var(--neutral-500)] text-center mb-10">
          Keine versteckten Kosten. Monatlich kündbar.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <PricingCard
            title="Solo"
            subtitle="Für Einzelanwälte"
            price="99"
            features={["50 Anfragen/Monat", "Alle Rechtsgebiete", "Gutachten-Export", "E-Mail-Support"]}
          />
          <PricingCard
            title="Standard"
            subtitle="Für kleine Kanzleien"
            price="249"
            features={["200 Anfragen/Monat", "Alle Rechtsgebiete", "Gutachten-Export", "Prioritäts-Support", "Verlauf & Favoriten"]}
            highlighted
          />
          <PricingCard
            title="Kanzlei"
            subtitle="Für Kanzleien"
            price="499"
            features={["Unlimited Anfragen", "5 Seats inklusive", "Alle Rechtsgebiete", "Gutachten-Export", "Dedizierter Support"]}
          />
        </div>

        <div className="text-center mt-10">
          <p className="text-sm text-[var(--neutral-500)]">
            Verbraucher? Ab{" "}
            <a href="/b2c" className="text-[var(--brand-primary)] hover:underline font-medium">
              19 EUR/Monat
            </a>{" "}
            — oder 4,99 EUR pro Einzelabfrage.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface-overlay)]">
        <div className="container-wide py-8 flex items-center justify-between text-sm text-[var(--neutral-500)]">
          <p>{String.fromCodePoint(0xa7)} Paragraf.ai — Recht für alle.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[var(--neutral-900)]">Impressum</a>
            <a href="#" className="hover:text-[var(--neutral-900)]">Datenschutz</a>
            <a href="#" className="hover:text-[var(--neutral-900)]">AGB</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PricingCard({
  title,
  subtitle,
  price,
  features,
  highlighted = false,
}: {
  title: string;
  subtitle: string;
  price: string;
  features: string[];
  highlighted?: boolean;
}) {
  return (
    <Card
      className={
        highlighted
          ? "border-[var(--brand-primary)] shadow-[var(--shadow-lg)] relative"
          : ""
      }
    >
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--brand-primary)] text-white text-xs font-medium px-3 py-0.5 rounded-full">
          Beliebt
        </span>
      )}
      <p className="text-sm font-medium text-[var(--neutral-500)]">{subtitle}</p>
      <h4 className="text-xl font-serif font-bold mt-1">{title}</h4>
      <p className="mt-3">
        <span className="text-3xl font-bold">{price}</span>
        <span className="text-[var(--neutral-500)] text-sm"> EUR/Monat</span>
      </p>
      <ul className="mt-6 space-y-2">
        {features.map((f) => (
          <li key={f} className="text-sm text-[var(--neutral-600)] flex items-start gap-2">
            <span className="text-[var(--success)]">&#10003;</span>
            {f}
          </li>
        ))}
      </ul>
      <Button
        variant={highlighted ? "primary" : "secondary"}
        className="w-full mt-6"
      >
        Jetzt starten
      </Button>
    </Card>
  );
}
