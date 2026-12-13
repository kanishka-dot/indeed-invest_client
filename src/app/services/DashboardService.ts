import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { DashboardData } from '../models/DashboardData';

@Injectable({ providedIn: 'root' })
export class DashboardService {
    private readonly apiUrl = '/api/dashboard';

    constructor(private http: HttpClient) { }

    getDashboardData(): Observable<DashboardData> {
        return this.http.get<DashboardData>(this.apiUrl).pipe(
            catchError((err) => throwError(() => new Error(err.message)))
        );
    }
}