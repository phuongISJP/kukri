import { Injectable } from '@angular/core';

@Injectable()
export class TimeService {
    public epochTimeInSeconds: number;

    constructor() {
        
    }

    getEpochTimeInSeconds(): number {
        return Math.round( new Date().getTime() / 1000 );
    }    
}

