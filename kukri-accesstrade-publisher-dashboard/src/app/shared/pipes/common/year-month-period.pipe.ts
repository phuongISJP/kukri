import { Pipe, PipeTransform, Injectable } from '@angular/core';
import * as moment from 'moment';
import { DatePeriod } from './../../models/payments/date-period.model';

@Pipe({name: "yearMonthPeriod"})
@Injectable()
export class YearMonthPeriodPipe implements PipeTransform {
    transform( yearMonthPeriod: DatePeriod, format: string ): any {
        if ( yearMonthPeriod ) {
            if(yearMonthPeriod.from === yearMonthPeriod.to) {
                return moment( yearMonthPeriod.to ).format( format );
            }
            return moment( yearMonthPeriod.from ).format( format ) + ' - ' + moment( yearMonthPeriod.to ).format( format );
        }
    }
}