import { Injectable } from '@angular/core';

@Injectable()
export class TimeService {
    public epochTimeInSeconds: number;

    constructor() { }

    /**
     * Generate a number of epoch time in seconds.
     * @return {number} A number of epoch time in seconds.
     */
    getEpochTimeInSeconds(): number {
        return Math.round( new Date().getTime() / 1000 );
    }    
}

