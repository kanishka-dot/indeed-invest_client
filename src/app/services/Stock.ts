import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Stock } from '../models/stock';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StockService {
    private apiUrl = 'http://localhost:8090/api/market/index';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Stock[]> {
        return this.http.get<Stock[]>(this.apiUrl);
    }


    getByIndex(index: string): Observable<Stock> {
        return this.http.get<Stock>(`${this.apiUrl}/${index}`);
    }

}