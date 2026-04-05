import { Component } from '@angular/core';
import { IndexOverviewComponent } from '../../shared/components/cards/index-overview/index-overview.component';
import { StockService } from '../../services/Stock';
import { Stock } from '../../models/stock';

@Component({
  selector: 'app-stock',
  imports: [IndexOverviewComponent],
  templateUrl: './stock.component.html',
  styleUrl: './stock.component.css',
})
export class StockComponent {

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

  constructor(
    private StockService: StockService
  ) {

    this.loadStock();
  }


  loadStock() {
    this.StockService.getByIndex("COMB.N0000").subscribe(data => {
      this.stock = data;
    });
  }
}
