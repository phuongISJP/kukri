import { Pipe, PipeTransform, Injectable } from '@angular/core';

import { MomentService } from '../../services/common';

@Pipe( { name: 'monthDayFormat' })
@Injectable()
export class MonthDayFormatPipe implements PipeTransform {
    
    constructor(private momentService: MomentService) {}

    transform( date: string ): string {
        if (!date) {
            return '';
        }
        return this.momentService.getMonthOfDateWithFormat(date, this.momentService.mediumDateFormat);
    }
}