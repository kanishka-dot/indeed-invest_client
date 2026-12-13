import { Injectable } from "@angular/core";
import { BehaviorSubject } from 'rxjs';

/**
 * CacheService
 * --------------------------------------------------------------------
 * A lightweight global caching service for Angular applications.
 *
 * This service provides in-memory caching mechanisms to improve
 * application performance and reduce unnecessary API calls.
 *
 * It supports two caching strategies:
 *
 * 1. Read-Only Cache
 *    - Stores static data that is written once and never modified.
 *    - Example: stock symbols, configuration data, lookup tables.
 *
 * 2. Mutable Reactive Cache
 *    - Stores dynamic state using RxJS BehaviorSubject.
 *    - Allows real-time updates across multiple components.
 *    - Example: selected stock, UI state, shared form data.
 *
 * --------------------------------------------------------------------
 * Design Principles:
 *
 * - Singleton Service (providedIn: 'root') ensures global access
 * - Separation of static and reactive state
 * - Memory-based fast access (no persistent storage)
 * - Reactive programming support using RxJS
 *
 * --------------------------------------------------------------------
 * Usage Flow:
 *
 * 1. Data is fetched from API (first time)
 * 2. Stored in cache service
 * 3. Retrieved from cache in subsequent calls
 * 4. Reactive cache automatically notifies subscribers on updates
 *
 */
@Injectable({
    providedIn: 'root'
})
export class CacheService {

    private readOnlyCache = new Map<string, any>();
    private mutableCache = new Map<string, BehaviorSubject<any>>();


    setReadOnly<T>(key: string, value: T) {
        if (!this.readOnlyCache.has(key)) {
            this.readOnlyCache.set(key, value);
        }
    }


    getReadonly<T>(key: string): T | null {
        return this.readOnlyCache.get(key) ?? null;
    }


    hasReadonly(key: string): boolean {
        return this.readOnlyCache.has(key);
    }


    setMutable<T>(key: string, value: T) {
        if (!this.mutableCache.has(key)) {
            this.mutableCache.set(key, new BehaviorSubject<T>(value));
        } else {
            this.mutableCache.get(key)!.next(value);
        }
    }


    getMutableValue<T>(key: string): T | null {
        return this.mutableCache.get(key)?.value ?? null;
    }

    clearReadOnlyCache() {
        this.readOnlyCache.clear();
    }

    clearMutableCache() {
        this.mutableCache.clear();
    }

}