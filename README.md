# Paragraf.ai

**KI-gestützte Rechtsberatung für Deutschland**

RAG-basierte Rechtsplattform mit Claude Opus 4 — das gesamte deutsche Bundesrecht als Wissensbasis.

## Stack

- **Frontend**: Next.js 15 + Tailwind CSS (Impeccable design system)
- **LLM**: Claude Opus 4 via Anthropic API
- **RAG**: Voyage-3 Embeddings + Pinecone Vector DB
- **Auth**: Clerk
- **Billing**: Stripe
- **Database**: Supabase (PostgreSQL)

## Rechtsgebiete (RAG-Wissensbasis)

| Gesetz | Beschreibung |
|--------|-------------|
| BGB | Bürgerliches Gesetzbuch (2.385 §§) |
| EStG | Einkommensteuergesetz |
| UStG | Umsatzsteuergesetz |
| GewStG | Gewerbesteuergesetz |
| AO | Abgabenordnung |
| VwVfG | Verwaltungsverfahrensgesetz |
| VwGO | Verwaltungsgerichtsordnung |

## Architektur

```
Query → Embedding (Voyage-3) → Similarity Search (Pinecone) → Context Assembly → Claude Opus 4 → Response
```

**B2B** (Kanzlei-Assistent): Gutachtenstil, exakte Normverweise, Export als DOCX/PDF
**B2C** (Verbraucher): Verständliche Sprache, Ampel-System (Risikobewertung), Kanzlei-Vermittlung

## Deployment (Vercel)

1. Create a new repo `heyaytac/paragraf-ai` on GitHub
2. Push this code to the new repo
3. Import the repo on [vercel.com/new](https://vercel.com/new)
4. Set the following environment variables in Vercel Project Settings:

| Variable | Description |
|----------|------------|
| `ANTHROPIC_API_KEY` | Claude API key |
| `VOYAGE_API_KEY` | Voyage AI embedding key |
| `PINECONE_API_KEY` | Pinecone vector DB key |
| `PINECONE_INDEX` | `paragraf-laws` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service key |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk public key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe public key |

5. Deploy — Vercel auto-detects Next.js and deploys to `fra1` (Frankfurt) region

## Local Setup

```bash
# 1. Dependencies installieren
npm install

# 2. Environment variables konfigurieren
cp .env.example .env
# API-Keys eintragen

# 3. Gesetzestexte embedden
mkdir -p data/laws
# Gesetzestexte von gesetze-im-internet.de herunterladen
npm run embed

# 4. Entwicklungsserver starten
npm run dev
```

## Routen

| Route | Beschreibung |
|-------|-------------|
| `/` | Landing Page |
| `/b2b/dashboard` | Kanzlei-Dashboard (Chat-Interface) |
| `/b2b/gutachten` | Gutachten-Verwaltung |
| `/b2c` | Verbraucher-Startseite |
| `/b2c/wizard` | Geführte Rechtsanfrage |
| `/api/chat` | Chat-API (RAG + Claude) |

## Pricing

| Plan | Preis | Queries |
|------|-------|---------|
| B2B Solo | 99 EUR/Mo | 50 |
| B2B Standard | 249 EUR/Mo | 200 |
| B2B Kanzlei | 499 EUR/Mo | Unlimited (5 Seats) |
| B2C Basis | 19 EUR/Mo | 10 |
| B2C Pro | 39 EUR/Mo | 30 |

## RDG-Compliance

- **B2B**: Software-Tool für zugelassene Rechtsanwälte (kein RDG-Problem)
- **B2C**: Allgemeine Rechtsinformation (Modell A) + Kanzlei-Partnership (Modell B)
- Pflicht-Disclaimer auf allen B2C-Seiten

---

*§ Paragraf.ai — Recht für alle.*
