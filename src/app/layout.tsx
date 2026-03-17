import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paragraf.ai — KI-gestützte Rechtsberatung",
  description:
    "Deutschlands intelligenteste Rechtsplattform. RAG-gestützte Analysen auf Basis des gesamten Bundesrechts.",
  keywords: [
    "Rechtsberatung",
    "KI",
    "Legal AI",
    "deutsches Recht",
    "BGB",
    "Rechtsanalyse",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
