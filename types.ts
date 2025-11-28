export interface ClientDetails {
  clientName: string;
  projectName: string;
  projectType: string;
  projectDate: string;
  location: string;
  budgetRange: string;
  notes: string;
}

export interface QuoteLineItem {
  description: string;
  details: string;
  price: number;
}

export interface QuoteData {
  title: string;
  summary: string;
  creativeVision: string;
  moodKeywords: string[];
  deliverables: string[];
  lineItems: QuoteLineItem[];
  totalPrice: number;
  timeline: string;
}
