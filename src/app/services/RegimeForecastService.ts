import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegimePrediction } from '../models/RegimePrediction';

@Injectable({
  providedIn: 'root',
})
export class RegimeForecastService {

    constructor(private http: HttpClient) { }

    private url = 'http://localhost:8090/api/v.1/regimeforecast';


    getForecastRegime(symbol: string): Observable<RegimePrediction> {
        let mysmbol =  'S&P SL20' == symbol ? 'spsl20' : symbol
        console.log(`${this.url}/${mysmbol}`)
        return this.http.get<RegimePrediction>(`${this.url}/${mysmbol}`);
    }

     getForecastRegimeBySymbol(symbol: string): Observable<RegimePrediction> {
        console.log(`${this.url}/${symbol}`)
        return this.http.get<RegimePrediction>(`${this.url}/${symbol}`);
    }
}