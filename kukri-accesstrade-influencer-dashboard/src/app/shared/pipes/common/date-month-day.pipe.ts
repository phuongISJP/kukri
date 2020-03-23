import { Pipe, PipeTransform, Injectable } from '@angular/core';

import { MomentService } from '../../services/common';

@Pipe( { name: 'monthDayformat' })
@Injectable()
export class DateMonthDayPipe implements PipeTransform {
    
    constructor(public momentService: MomentService) {}

    transform( date: string ): string {
        if (!date) {
            return '';
        }
        return this.momentService.getMonthOfDateWithFormat(date, this.momentService.mediumDateFormat);;
    }
}