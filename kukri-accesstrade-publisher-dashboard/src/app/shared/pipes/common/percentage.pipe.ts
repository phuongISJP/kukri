import { Pipe, PipeTransform, Injectable } from '@angular/core';

/**
 * Convert decimal rate to percentage format
 */
@Pipe({ name: 'percentage' })
@Injectable()
export class PercentagePipe implements PipeTransform {
    transform(value: number | string): string {
        if (value === 0 || value === '0') {
            return '0%';
        }
        
        if (!value) {
            return '-';
        }

        const numValue = typeof value === 'string' ? parseFloat(value) : value;
        return (numValue * 100).toFixed(2) + '%';
    }
}