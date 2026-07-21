export interface Feature {
  id: string;
  title: string;
  badge: string;
  shortDescription: string;
  description: string;
  problem: string;
  solution: string;
  benefit: string;
  exampleData?: any;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

export interface CreditPackage {
  name: string;
  credits: number;
  priceCOP: number;
  pricePerCredit: number;
  extraBonus: string;
  isPopular: boolean;
  idealFor: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
