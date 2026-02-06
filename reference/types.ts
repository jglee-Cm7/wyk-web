export interface FrameworkItem {
  category: string;
  purpose: string;
  kpi: string;
  strategy: string;
}

export interface StatItem {
  label: string;
  value: string;
  description: string;
}

export interface RiskItem {
  title: string;
  description: string;
  iconName: "Shield" | "MessageCircle" | "FileCheck" | "Siren";
}

export interface TossFitItem {
  problem: string;
  solution: string;
}

export interface CampaignDetail {
  title: string;
  type: "Business" | "Case" | "Goods";
  description: string;
  tags: string[];
}

export interface PerformanceRecord {
  title: string;
  category: string;
  amount: string;
  date: string;
  highlight?: boolean;
}
