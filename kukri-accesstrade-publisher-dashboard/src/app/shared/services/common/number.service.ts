import { Injectable } from '@angular/core';

@Injectable()
export class NumberService {

    constructor() { }

    /**
     * Get the signum of a number.
     * @param {number} A number.
     * @return {string} The signum of a number.
     */
    getSignumOf( num: number ): string {
        return num >= 0 ? '+' : '-';
    }
}
