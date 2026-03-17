"use client";

import { ChatInterface } from "@/components/chat/chat-interface";

export default function B2BDashboard() {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-[var(--neutral-950)] text-[var(--neutral-200)] flex flex-col">
        <div className="px-5 py-5 border-b border-[var(--neutral-800)]">
          <h1 className="text-lg font-serif font-bold text-white tracking-tight">
            <span className="text-[var(--accent-gold)]">{String.fromCodePoint(0xa7)}</span>{" "}
            Paragraf.ai
          </h1>
          <p className="text-xs text-[var(--neutral-400)] mt-0.5">
            Kanzlei-Assistent
          </p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          <SidebarLink active label="Neue Anfrage" icon="+" />
          <SidebarLink label="Verlauf" icon="&#8986;" />
          <SidebarLink label="Gutachten" icon="&#128196;" />
          <SidebarLink label="Favoriten" icon="&#9734;" />
        </nav>

        <div className="px-5 py-4 border-t border-[var(--neutral-800)]">
          <div className="text-xs text-[var(--neutral-400)]">
            <p>Standard-Plan</p>
            <p className="mt-1">42 / 200 Anfragen</p>
            <div className="mt-2 h-1.5 bg-[var(--neutral-800)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--brand-light)] rounded-full"
                style={{ width: "21%" }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col bg-[var(--surface)]">
        <header className="px-6 py-3 border-b border-[var(--border)] flex items-center justify-between">
          <h2 className="text-sm font-medium text-[var(--neutral-600)]">
            Juristische Recherche
          </h2>
          <div className="flex items-center gap-3">
            <button className="text-sm text-[var(--neutral-500)] hover:text-[var(--neutral-900)] transition-colors">
              Export
            </button>
            <div className="w-8 h-8 rounded-full bg-[var(--brand-lighter)] flex items-center justify-center text-sm font-medium text-[var(--brand-primary)]">
              RA
            </div>
          </div>
        </header>

        <ChatInterface
          mode="b2b"
          placeholder="Rechtsfrage eingeben (z.B. 'Verjährungsfrist Kaufpreisanspruch')"
        />
      </main>
    </div>
  );
}

function SidebarLink({
  label,
  icon,
  active = false,
}: {
  label: string;
  icon: string;
  active?: boolean;
}) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-[var(--radius-md)] text-sm transition-colors ${
        active
          ? "bg-[var(--neutral-800)] text-white"
          : "text-[var(--neutral-400)] hover:bg-[var(--neutral-800)] hover:text-[var(--neutral-200)]"
      }`}
    >
      <span className="text-base">{icon}</span>
      {label}
    </button>
  );
}
