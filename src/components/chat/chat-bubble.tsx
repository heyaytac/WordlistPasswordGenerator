"use client";

import type { ChatMessage } from "@/types";
import ReactMarkdown from "react-markdown";

interface ChatBubbleProps {
  message: ChatMessage;
  onSourceClick?: () => void;
}

const riskBadge: Record<string, { label: string; className: string }> = {
  niedrig: { label: "Niedrig", className: "risk-low bg-green-50 border-green-200" },
  mittel: { label: "Mittel", className: "risk-medium bg-yellow-50 border-yellow-200" },
  hoch: { label: "Hoch", className: "risk-high bg-red-50 border-red-200" },
};

export function ChatBubble({ message, onSourceClick }: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] px-4 py-3 ${
          isUser ? "chat-bubble-user" : "chat-bubble-ai"
        }`}
      >
        {/* Risk badge for B2C */}
        {message.riskLevel && (
          <div className="mb-2">
            <span
              className={`inline-block px-2 py-0.5 text-xs font-medium border rounded-full ${
                riskBadge[message.riskLevel].className
              }`}
            >
              Risiko: {riskBadge[message.riskLevel].label}
            </span>
          </div>
        )}

        {/* Message content */}
        <div className="prose prose-sm max-w-none text-[var(--neutral-900)]">
          {isUser ? (
            <p className="m-0">{message.content}</p>
          ) : (
            <ReactMarkdown>{message.content}</ReactMarkdown>
          )}
        </div>

        {/* Source references */}
        {message.sources && message.sources.length > 0 && (
          <button
            onClick={onSourceClick}
            className="mt-2 text-xs text-[var(--brand-primary)] hover:underline"
          >
            {message.sources.length} Quellen anzeigen
          </button>
        )}
      </div>
    </div>
  );
}
