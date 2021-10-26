import { Injectable } from "@angular/core";

@Injectable()
export class CacheService {

    cacheData: Map<string, any> = new Map();

    set(key: string, value: any): void {
        this.cacheData.set(key, value);
    }

    pop(key: string): any {
        const data: any = this.cacheData.get(key);
        if (data) {
            this.cacheData.delete(key);
        }
        return data;
    }

    has(key: string): boolean {
        return this.cacheData.has(key);
    }
}