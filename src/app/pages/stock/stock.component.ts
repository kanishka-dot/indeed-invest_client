import { Component, Input } from '@angular/core';
import { IndexOverviewComponent } from '../../shared/components/cards/index-overview/index-overview.component';
import { StockService } from '../../services/Stock';
import { Stock } from '../../models/stock';
import { RegimePrediction } from '../../models/RegimePrediction';
import { CompanySummaryComponent } from "../../shared/components/cards/company-summary/company-summary.component";
import { StockLineChartComponent } from "../../shared/components/cards/stock-line-chart/stock-line-chart.component";
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { PriceChart } from '../../models/PriceChart';
import { RegimeForecastService } from '../../services/RegimeForecastService';
import { RegimePredictionComponent } from '../../shared/components/regime-predicition/regime-predicition.component';

@Component({
  selector: 'app-stock',
  imports: [IndexOverviewComponent, CompanySummaryComponent, StockLineChartComponent, RegimePredictionComponent],
  templateUrl: './stock.component.html',
  styleUrl: './stock.component.css',
})
export class StockComponent {

  selectedSymbol : string = ''

  constructor(
    private StockService: StockService,
    private RegimeForecast: RegimeForecastService,
    private route: ActivatedRoute,
  ) {

  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const symbol = params.get('symbol');
      if (symbol) {
        this.loadStock(symbol);
      }
    });
  }
  


  stock: Stock = {
    id: 0,
    symbol: '',
    name: '',
    isin: '',
    issueDate: new Date(),
    quantityIssued: 0,
    parValue: 0,
    issuedPrice: 0,
    lastTradedPrice: 0,
    hiTrade: 0,
    lowTrade: 0,
    closingPrice: 0,
    marketCap: 0,
    marketCapPercentage: 0,
    symbolIndexShareVolume: 0,
    change: 0,
    changePercentage: 0
  };



  priceChart:PriceChart = {

  title: 'Closing Price',

  subtitle: 'Last 30 Trading Days',

  seriesName: 'Closing Price',

  categories: [

    '01 Jul',
    '02 Jul',
    '03 Jul',
    '04 Jul',
    '07 Jul',
    '08 Jul'

  ],

  data: [

    174.2,
    175.4,
    176.8,
    174.9,
    178.1,
    179.3

  ],

  latestValue: 179.3,

  highestValue: 180.2,

  lowestValue: 173.9

};

  StockSummary = {
  
      symbol: '',
      companyName: '',
  
      description:
        '',
  
      sector: '',
      industry: '',
      listedSince: '',
      headquarters: '',
      website: '',
  
      marketCap: '',
      revenueGrowth: 0,
      profitGrowth: 0,
      eps: 0,
      peRatio: 0,
      dividendYield: 0,
  
      businessSegments: [
   ''
      ]
    };



  loadStock(symbol: string) {

    this.selectedSymbol = symbol;


    forkJoin({

      stock:
        this.StockService.getByIndex(symbol),

      StockSummary:
        this.StockService.getCompanyPrfileBySymbol(symbol),

      priceChart: this.StockService.getLastDaysTradedPrice(symbol, 30)


    }).subscribe({

      next: result => {

        this.stock = result.stock;
        this.StockSummary = result.StockSummary;
        this.priceChart = result.priceChart;
        this.loading = false;

      },

      error: error => {

        console.error(error);

        this.loading = false;

      }

    });

  }

prediction: RegimePrediction = {
  predictedRegime: 'Bull',
  confidence: 87.45,
  bullProbability:87.45 ,
  neutralProbability: 8.30,
  bearProbability: 4.25,
  predictionDate: '27 Jul 2026',
};

loading = false;



}
