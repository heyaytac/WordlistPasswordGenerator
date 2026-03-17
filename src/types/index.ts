/** Legal domains covered by PARAGRAF.AI */
export type LegalDomain =
  | "BGB"
  | "EStG"
  | "UStG"
  | "GewStG"
  | "AO"
  | "VwVfG"
  | "VwGO";

/** Subscription tier */
export type PlanTier =
  | "b2b_solo"
  | "b2b_standard"
  | "b2b_kanzlei"
  | "b2c_basis"
  | "b2c_pro"
  | "b2c_single";

/** User role */
export type UserRole = "anwalt" | "kanzlei_admin" | "verbraucher";

/** Risk assessment level (Ampel-System) */
export type RiskLevel = "niedrig" | "mittel" | "hoch";

/** Chat message */
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: LegalSource[];
  riskLevel?: RiskLevel;
  createdAt: Date;
}

/** Legal source reference from RAG */
export interface LegalSource {
  law: LegalDomain;
  paragraph: string;
  absatz?: string;
  satz?: string;
  title: string;
  text: string;
  similarity: number;
}

/** RAG query result */
export interface RAGResult {
  sources: LegalSource[];
  context: string;
}

/** Gutachten (legal opinion) export format */
export interface Gutachten {
  id: string;
  title: string;
  sachverhalt: string;
  rechtsfragen: string[];
  analyse: string;
  ergebnis: string;
  quellen: LegalSource[];
  createdAt: Date;
}

/** B2C wizard step */
export interface WizardStep {
  id: string;
  question: string;
  type: "select" | "text" | "date" | "yesno";
  options?: string[];
  helpText?: string;
}

/** B2C case category */
export type CaseCategory =
  | "mietrecht"
  | "arbeitsrecht"
  | "kaufrecht"
  | "schadensersatz"
  | "kuendigung"
  | "steuerrecht"
  | "verwaltungsrecht"
  | "sonstiges";

/** Query usage tracking */
export interface UsageRecord {
  userId: string;
  plan: PlanTier;
  queriesUsed: number;
  queriesLimit: number;
  periodStart: Date;
  periodEnd: Date;
}
