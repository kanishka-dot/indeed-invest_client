import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Stock } from '../models/stock';
import { Observable } from 'rxjs';
import { StockSummary } from '../models/StockSummary';
import { PriceChart } from '../models/PriceChart';

@Injectable({
  providedIn: 'root',
})
export class StockService {
    private companyProfileUrl = 'http://localhost:8090/api/market/companyProfile';
    private indexUrl = 'http://localhost:8090/api/market/index';
    private lastDaysTradeDate = 'http://localhost:8090/api/transactions/past_transactions';

    constructor(private http: HttpClient) { }

    // getAll(): Observable<Stock[]> {
    //     return this.http.get<Stock[]>(this.apiUrl);
    // }


    getByIndex(index: string): Observable<Stock> {
        return this.http.get<Stock>(`${this.indexUrl}/${index}`);
    }

    getCompanyPrfileBySymbol(symbol: string): Observable<StockSummary> {
        return this.http.get<StockSummary>(`${this.companyProfileUrl}/${symbol}`);
    }

     getLastDaysTradedPrice(symbol: string, days: number): Observable<PriceChart> {
        return this.http.get<PriceChart>(`${this.lastDaysTradeDate}?symbol=${symbol}&days=${days}`);
    }


}