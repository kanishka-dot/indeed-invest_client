import { Component, Input  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockSummary } from '../../../../models/StockSummary';



@Component({
  selector: 'app-company-summary',
  imports: [CommonModule],
  templateUrl: './company-summary.component.html',
  styleUrl: './company-summary.component.css',
})
export class CompanySummaryComponent {

 @Input() summary: StockSummary = {

    symbol: 'JKH.N0000',
    companyName: 'John Keells Holdings PLC',

    description:
      'John Keells Holdings PLC is Sri Lanka’s largest listed conglomerate operating in transportation, leisure, property development, consumer foods, retail and financial services.',

    sector: 'Capital Goods',
    industry: 'Diversified Holdings',
    listedSince: '1987',
    headquarters: 'Colombo, Sri Lanka',
    website: 'www.keells.com',

    marketCap: 'Rs. 245 Billion',
    revenueGrowth: 8.2,
    profitGrowth: 12.5,
    eps: 18.42,
    peRatio: 13.8,
    dividendYield: 2.8,

    businessSegments: [
      'Transportation',
      'Retail',
      'Hotels & Leisure',
      'Property',
      'Financial Services'
    ]
  };
}
