import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';

@Injectable()
export class TimeService {
    public epochTimeInSeconds: number;

    constructor( private datePipe: DatePipe ) { }

    /**
     * Generate a number of epoch time in seconds.
     * @return {number} A number of epoch time in seconds.
     */
    getEpochTimeInSeconds(): number {
        return Math.round( new Date().getTime() / 1000 );
    }    
    

    /**
     * Generate a date range string by fromDate and toDate
     * @return {string} A string of date range.
     */
    generateDateRange(fromDate, toDate): string {
        return this.datePipe.transform(fromDate, 'MMM dd') + ' ~ ' + this.datePipe.transform(toDate, 'MMM dd');
    }
}

