import { Injectable } from '@angular/core';
import { dateFormatDisplay, dateFormatApi, dateRangeSeparator, dateRangeMonth, dateRangeWeek, dateRangeDays, dateRangeMin } from '../../constants';
import * as moment from 'moment';

@Injectable()
export class DateRangePickerService {

    generateDailyReportOptions( startDate: string, endDate: string ) {
        return {
            autoApply: true,
            startDate: moment(startDate),
            endDate: moment(endDate),
            minDate: dateRangeMin,
            maxDate: moment(),
            dateLimit: {
                days: 184
            },
            ranges: {
                "Today": [moment(), moment()],
                "Yesterday": [moment().subtract( 1, dateRangeDays ), moment().subtract( 1, dateRangeDays )],
                "Last 7 Days": [moment().subtract( 6, dateRangeDays ), moment()],
                "Last 14 Days": [moment().subtract( 13, dateRangeDays ), moment()],
                "Last 30 Days": [moment().subtract( 29, dateRangeDays ), moment()],
                "This Week": [moment().startOf( dateRangeWeek ), moment().endOf( dateRangeWeek )],
                "Last Week": [moment().subtract( 1, dateRangeWeek ).startOf( dateRangeWeek ), moment().subtract( 1, dateRangeWeek ).endOf( dateRangeWeek )],
                "This Month": [moment().startOf( dateRangeMonth ), moment().endOf( dateRangeMonth )],
                "Last Month": [moment().subtract( 1, dateRangeMonth ).startOf( dateRangeMonth ), moment().subtract( 1, dateRangeMonth ).endOf( dateRangeMonth )],
            },
            opens: "center",
            buttonClasses: ["btn"],
            format: dateFormatApi,
            separator: dateRangeSeparator,
            locale: {
                format: dateFormatDisplay
            },
        };
    }

    generateRange( startDate: string, endDate: string ) {
        return moment( startDate ).format( dateFormatDisplay ) + dateRangeSeparator + moment( endDate ).format( dateFormatDisplay );
    }

    generateDailyReportDefaultStartDate() {
        return moment().subtract( 29, dateRangeDays );
    }
    
    generateDailyReportDefaultEndDate() {
        return moment();
    }
}