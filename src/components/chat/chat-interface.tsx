"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChatBubble } from "./chat-bubble";
import { SourcePanel } from "./source-panel";
import type { ChatMessage, LegalSource, LegalDomain } from "@/types";

interface ChatInterfaceProps {
  mode: "b2b" | "b2c";
  placeholder?: string;
}

export function ChatInterface({
  mode,
  placeholder = "Stellen Sie Ihre Rechtsfrage...",
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeSources, setActiveSources] = useState<LegalSource[]>([]);
  const [selectedLaw, setSelectedLaw] = useState<LegalDomain | "">("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim(),
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: userMessage.content,
          mode,
          law: selectedLaw || undefined,
          conversationHistory: messages,
        }),
      });

      if (!response.ok) throw new Error("Anfrage fehlgeschlagen");

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.content,
        sources: data.sources,
        riskLevel: data.riskLevel,
        createdAt: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setActiveSources(data.sources ?? []);
    } catch {
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Es tut mir leid, es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
        createdAt: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  const laws: { value: LegalDomain | ""; label: string }[] = [
    { value: "", label: "Alle Rechtsgebiete" },
    { value: "BGB", label: "BGB — Bürgerliches Gesetzbuch" },
    { value: "EStG", label: "EStG — Einkommensteuergesetz" },
    { value: "UStG", label: "UStG — Umsatzsteuergesetz" },
    { value: "GewStG", label: "GewStG — Gewerbesteuergesetz" },
    { value: "AO", label: "AO — Abgabenordnung" },
    { value: "VwVfG", label: "VwVfG — Verwaltungsverfahrensgesetz" },
    { value: "VwGO", label: "VwGO — Verwaltungsgerichtsordnung" },
  ];

  return (
    <div className="flex h-full">
      {/* Main chat area */}
      <div className="flex-1 flex flex-col">
        {/* Law filter (B2B only) */}
        {mode === "b2b" && (
          <div className="px-6 py-3 border-b border-[var(--border)] bg-[var(--surface-overlay)]">
            <select
              value={selectedLaw}
              onChange={(e) =>
                setSelectedLaw(e.target.value as LegalDomain | "")
              }
              className="text-sm bg-transparent border border-[var(--border)] rounded-[var(--radius-sm)] px-3 py-1.5 focus-ring"
            >
              {laws.map((law) => (
                <option key={law.value} value={law.value}>
                  {law.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full text-[var(--neutral-400)]">
              <div className="text-center">
                <p className="text-2xl mb-2 font-serif">
                  {String.fromCodePoint(0xa7)}
                </p>
                <p className="text-lg font-serif">
                  {mode === "b2b"
                    ? "Ihr juristischer Recherche-Assistent"
                    : "Ihre Rechtsfrage, verständlich beantwortet"}
                </p>
                <p className="text-sm mt-2">
                  {placeholder}
                </p>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message}
              onSourceClick={
                message.sources
                  ? () => setActiveSources(message.sources!)
                  : undefined
              }
            />
          ))}

          {isLoading && (
            <div className="chat-bubble-ai max-w-[80%] px-4 py-3">
              <div className="flex items-center gap-2 text-[var(--neutral-400)]">
                <div className="flex gap-1">
                  <span className="animate-bounce" style={{ animationDelay: "0ms" }}>.</span>
                  <span className="animate-bounce" style={{ animationDelay: "150ms" }}>.</span>
                  <span className="animate-bounce" style={{ animationDelay: "300ms" }}>.</span>
                </div>
                <span className="text-sm">Analyse läuft...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <form
          onSubmit={handleSubmit}
          className="px-6 py-4 border-t border-[var(--border)] bg-[var(--surface-raised)]"
        >
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-4 py-3 border border-[var(--border)] rounded-[var(--radius-lg)] bg-[var(--surface)] text-[var(--neutral-900)] placeholder:text-[var(--neutral-400)] focus-ring transition-colors"
              disabled={isLoading}
            />
            <Button type="submit" loading={isLoading} size="lg">
              Fragen
            </Button>
          </div>
          {mode === "b2c" && (
            <p className="text-xs text-[var(--neutral-400)] mt-2">
              Dies ist eine allgemeine Rechtsinformation, keine Rechtsberatung
              i.S.d. RDG.
            </p>
          )}
        </form>
      </div>

      {/* Source panel (B2B) */}
      {mode === "b2b" && activeSources.length > 0 && (
        <SourcePanel
          sources={activeSources}
          onClose={() => setActiveSources([])}
        />
      )}
    </div>
  );
}
