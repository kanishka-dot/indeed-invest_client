export interface StockSummary {

  symbol: string;
  companyName: string;
  description: string;

  sector: string;
  industry: string;
  listedSince: string;
  headquarters: string;
  website: string;

  marketCap: string;
  revenueGrowth: number;
  profitGrowth: number;
  eps: number;
  peRatio: number;
  dividendYield: number;

  businessSegments: string[];
}