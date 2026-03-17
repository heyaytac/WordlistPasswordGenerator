/**
 * Legal disclaimers for RDG compliance.
 * These MUST be displayed on all B2C pages.
 */

export function RDGDisclaimer() {
  return (
    <div className="bg-[var(--surface-overlay)] border border-[var(--border)] rounded-[var(--radius-md)] p-4 text-xs text-[var(--neutral-500)]">
      <p className="font-medium text-[var(--neutral-700)] mb-1">
        Rechtlicher Hinweis
      </p>
      <p>
        Paragraf.ai bietet allgemeine Rechtsinformationen im Sinne des Art. 5
        Abs. 1 GG. Es handelt sich nicht um eine Rechtsdienstleistung im Sinne
        des § 2 Abs. 1 RDG. Die bereitgestellten Informationen ersetzen keine
        individuelle Rechtsberatung durch eine zugelassene Rechtsanwältin oder
        einen zugelassenen Rechtsanwalt.
      </p>
      <p className="mt-2">
        Bei konkreten Rechtsfragen wenden Sie sich bitte an eine Anwaltskanzlei.
        Paragraf.ai übernimmt keine Haftung für Handlungen, die auf Grundlage
        der bereitgestellten Informationen vorgenommen werden.
      </p>
    </div>
  );
}

export function DSGVOBanner() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[var(--neutral-950)] text-white p-4 z-50 shadow-lg">
      <div className="container-wide flex items-center justify-between gap-4">
        <p className="text-sm">
          Wir verwenden Cookies und verarbeiten personenbezogene Daten gemäß
          unserer{" "}
          <a href="/datenschutz" className="underline">
            Datenschutzerklärung
          </a>
          . Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung)
          und Art. 6 Abs. 1 lit. f DSGVO (berechtigte Interessen).
        </p>
        <div className="flex gap-2 shrink-0">
          <button className="px-4 py-1.5 text-sm bg-white text-[var(--neutral-950)] rounded-[var(--radius-sm)] font-medium">
            Akzeptieren
          </button>
          <button className="px-4 py-1.5 text-sm border border-[var(--neutral-600)] rounded-[var(--radius-sm)]">
            Einstellungen
          </button>
        </div>
      </div>
    </div>
  );
}
