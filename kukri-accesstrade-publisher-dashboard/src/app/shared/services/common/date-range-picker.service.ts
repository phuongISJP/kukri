import { Injectable } from '@angular/core';
import {
    dailyReportMaxDays,
    dateRangeLabels,
    maximumNumberOfFutureMonths,
    monthlyReportMaxDays,
    reportMinDate, reportRangeLabels
} from '../../constants';
import { aiOptimizerMinDays } from '../../constants/ai-optimizer/ai-optimizer';
import { MomentService } from './moment.service';
import { DateRange } from '../../models';

@Injectable()
export class DateRangePickerService {

    constructor(
        private momentService: MomentService
    ) { }

    isMobile = window.innerWidth <= 768;

    /**
     * Quick range items for date range picker. Can add more items if needed.
     */
    reportRanges = {
        [dateRangeLabels.LAST_12_MONTHS]: [
            this.momentService.getMomentStartDateOfLatestMonths( 12 ),
            this.momentService.getMomentEndDateOfLatestMonths( 1 )
        ],
        [dateRangeLabels.THIS_YEAR]: [
            this.momentService.getMomentStartDateOfThisYear(),
            this.momentService.getMomentEndDateOfThisYear()
        ],
        [dateRangeLabels.LAST_YEAR]: [
            this.momentService.getMomentStartDateOfLatestYears( 1 ),
            this.momentService.getMomentEndDateOfLatestYears( 1 )
        ]
    }

    quickRangeItems = {
        [dateRangeLabels.TODAY]: new DateRange(
            this.momentService.getStartDateTimeOfGivenDate( this.momentService.getMoment() ),
            this.momentService.getEndDateTimeOfGivenDate( this.momentService.getMoment() ) ),
        [dateRangeLabels.YESTERDAY]: new DateRange(
            this.momentService.getStartDateTimeOfGivenDate( this.momentService.getMomentDateDaysBefore( 1 ) ),
            this.momentService.getEndDateTimeOfGivenDate( this.momentService.getMomentDateDaysBefore( 1 ) ) ),
        [dateRangeLabels.THIS_WEEK]: new DateRange(
            this.momentService.getMomentStartDateOfThisWeek(),
            this.momentService.getMomentEndDateOfThisWeek() ),
        [dateRangeLabels.LAST_WEEK]: new DateRange(
            this.momentService.getMomentStartDateOfLatestWeeks( 1 ),
            this.momentService.getMomentEndDateOfLatestWeeks( 1 ) ),
        [dateRangeLabels.THIS_MONTH]: new DateRange(
            this.momentService.getMomentStartDateOfThisMonth(),
            this.momentService.getMomentEndDateOfThisMonth() ),
        [dateRangeLabels.LAST_MONTH]: new DateRange(
            this.momentService.getMomentStartDateOfLatestMonths( 1 ),
            this.momentService.getMomentEndDateOfLatestMonths( 1 ) ),
        [dateRangeLabels.LAST_6_MONTHS]: new DateRange(
            this.momentService.getMomentStartDateOfLatestMonths( 6 ),
            this.momentService.getMomentEndDateOfLatestMonths( 1 ) ),
        [dateRangeLabels.LAST_3_MONTHS]: new DateRange(
            this.momentService.getMomentStartDateOfLatestMonths( 3 ),
            this.momentService.getMomentEndDateOfLatestMonths( 1 ) ),
        [dateRangeLabels.NEXT_3_MONTHS]: new DateRange(
            this.momentService.getMomentStartDateOfThisMonth(),
            this.momentService.getMomentEndDateOfNextMonths( 2 ) ),
        [dateRangeLabels.NEXT_6_MONTHS]: new DateRange(
            this.momentService.getMomentStartDateOfThisMonth(),
            this.momentService.getMomentEndDateOfNextMonths( 5 ) ),
    };

    /**
     * Generate the date range picker options.
     * @param {string} Start date in format 'YYYY-MM-DD'.
     * @param {string} End date in format 'YYYY-MM-DD'.
     * @param {boolean} (Optional) show calendar condition
     * @return {any} Date range picker settings
     */
    generateOptions( startDate: string, endDate: string, alwaysShowCalendars: boolean = true, showCustomRangeLabel:boolean = true ): any {
        const ranges = this.getDateRanges();
        return {
            options: {
                autoApply: true,
                startDate: this.momentService.getMomentDate( startDate ),
                endDate: this.momentService.getMomentDate( endDate ),
                minDate: this.momentService.getMomentDate( reportMinDate ),
                maxDate: this.momentService.getMomentOfAfterMonths( maximumNumberOfFutureMonths ),
                dateLimit: {
                    days: dailyReportMaxDays
                },
                ranges,
                opens: 'center',
                buttonClasses: ['btn'],
                format: this.momentService.defaultDateFormat,
                separator: this.momentService.dateRangeSeparator,
                locale: {
                    format: this.momentService.longDateFormat
                },
                alwaysShowCalendars,
                showCustomRangeLabel,
                linkedCalendars: !this.isMobile
            },
            range: this.momentService.generateDateRange( startDate, endDate, this.momentService.longDateFormat )
        };
    }

    /**
     * Generate the date range picker options for custom creative search.
     * @param startDate date in format 'YYYY-MM-DD'.
     * @param endDate date in format 'YYYY-MM-DD'.
     * @param alwaysShowCalendars (Optional) show calendar condition
     * @param showCustomRangeLabel (Optional) show calendar condition
     * @return Date range picker settings
     */
    generateOptionsForCustomCreativeSearch( startDate: string, endDate: string, alwaysShowCalendars: boolean = true, showCustomRangeLabel: boolean = true ): any {
        const ranges = this.generateDateRangePickerForCustomCreativeSearch(startDate);
        return {
            options: {
                autoApply: true,
                startDate: this.momentService.getMomentDate( startDate ),
                endDate: this.momentService.getMomentDate( endDate ),
                minDate: this.momentService.getMomentDate( reportMinDate ),
                maxDate: this.momentService.getMomentOfAfterMonths( maximumNumberOfFutureMonths ),
                dateLimit: {
                    days: dailyReportMaxDays
                },
                ranges,
                opens: "center",
                buttonClasses: ["btn"],
                format: this.momentService.defaultDateFormat,
                separator: this.momentService.dateRangeSeparator,
                locale: {
                    format: this.momentService.longDateFormat
                },
                alwaysShowCalendars,
                showCustomRangeLabel,
                linkedCalendars: !this.isMobile
            },
            range: this.momentService.generateDateRange( startDate, endDate, this.momentService.longDateFormat )
        };
    }

    /**
     * Returns the ranges for date conditions.
     * @return the ranges for date conditions
     */
    getDateRanges(): any {
        const momentDateToday: any = this.momentService.getMoment();
        return {
            "Today": [momentDateToday, momentDateToday],
            "Yesterday": [this.momentService.getMomentDateDaysBefore( 1 ), this.momentService.getMomentDateDaysBefore( 1 )],
            "Last 7 Days": [this.momentService.getMomentDateDaysBefore( 6 ), momentDateToday],
            "Last 14 Days": [this.momentService.getMomentDateDaysBefore( 13 ), momentDateToday],
            "Last 30 Days": [this.momentService.getMomentDateDaysBefore( 29 ), momentDateToday],
            "This Week": [this.momentService.getMomentStartDateOfThisWeek(), this.momentService.getMomentEndDateOfThisWeek()],
            "Last Week": [this.momentService.getMomentStartDateOfLatestWeeks( 1 ), this.momentService.getMomentEndDateOfLatestWeeks( 1 )],
            "This Month": [this.momentService.getMomentStartDateOfThisMonth(), this.momentService.getMomentEndDateOfThisMonth()],
            "Last Month": [this.momentService.getMomentStartDateOfLatestMonths( 1 ), this.momentService.getMomentEndDateOfLatestMonths( 1 )],
        }
    }

    /**
     * Returns the ranges for date conditions for custom creative search.
     * @return the ranges for date conditions
     */
    generateDateRangePickerForCustomCreativeSearch(startDate: string): any {
        const momentDateToday: any = this.momentService.getMoment();
        const momentCustomDate: any = this.momentService.getMomentDate(startDate);
        return {
            'Any Time': [momentCustomDate, momentDateToday],
            'This Week': [this.momentService.getMomentStartDateOfThisWeek(), this.momentService.getMomentEndDateOfThisWeek()],
            'Last Week': [this.momentService.getMomentStartDateOfLatestWeeks( 1 ),
                this.momentService.getMomentEndDateOfLatestWeeks( 1 )],
            'This Month': [this.momentService.getMomentStartDateOfThisMonth(),
                this.momentService.getMomentEndDateOfThisMonth()],
            'Last Month': [this.momentService.getMomentStartDateOfLatestMonths( 1 ),
                this.momentService.getMomentEndDateOfLatestMonths( 1 )],
        };
    }

    /**
     * Generate the month range picker options.
     * @param {string} Start date in format 'YYYY-MM-DD'.
     * @param {string} End date in format 'YYYY-MM-DD'.
     * @return {any} Date range picker settings
     */
    generateMonthRangePickerOptions( startDate: string, endDate: string, parentElement?: string, position?:string  ): any {
        return {
            options: {
                parentEl: '#' + parentElement,
                autoApply: true,
                startDate: this.momentService.getMomentDate( startDate ),
                endDate: this.momentService.getMomentDate( endDate ),
                minDate: this.momentService.getMomentDate( reportMinDate ),
                maxDate: this.momentService.getMomentOfAfterMonths( maximumNumberOfFutureMonths ),
                dateLimit: {
                    days: monthlyReportMaxDays
                },
                ranges: this.reportRanges,
                opens: position || 'center',
                buttonClasses: ['btn'],
                format: this.momentService.defaultMonthFormat,
                separator: this.momentService.dateRangeSeparator,
                locale: {
                    format: this.momentService.longMonthFormat
                },
                alwaysShowCalendars: true,
                linkedCalendars: !this.isMobile
            },
            range: this.momentService.generateDateRange( startDate, endDate, this.momentService.longMonthFormat )
        };
    }

    /**
     * Generate the month range picker options.
     * @param {string} startDate Start date in format 'YYYY-MM-DD'.
     * @param {string} endDate End date in format 'YYYY-MM-DD'.
     * @param {string} parentElement Parent element of date picker.
     * @return {any} Month range picker settings
     */
    generateMobileDateRangePickerOptions( startDate: string, endDate: string, parentElement?: string  ): any {
        return {
            options: {
                parentEl: '#' + parentElement,
                autoApply: true,
                startDate: this.momentService.getMomentDate( startDate ),
                endDate: this.momentService.getMomentDate( endDate ),
                minDate: this.momentService.getMomentDate( reportMinDate ),
                maxDate: this.momentService.getMomentOfAfterMonths( maximumNumberOfFutureMonths ),
                showDropdowns: true,
                dateLimit: {
                    days: monthlyReportMaxDays
                },
                opens: 'center',
                buttonClasses: ['btn'],
                format: this.momentService.defaultMonthFormat,
                separator: this.momentService.dateRangeSeparator,
                locale: {
                    format: this.momentService.longMonthFormat
                },
                alwaysShowCalendars: true,
                linkedCalendars: false
            },
            range: this.momentService.generateDateRange( startDate, endDate, this.momentService.longDateFormat)
        };
    }

    /**
     * Generate the date range picker options for invoice search.
     * @param {string} startDate Start date in format 'YYYY-MM-DD'.
     * @param {string} endDate End date in format 'YYYY-MM-DD'.
     * @param {string} parentElement Parent element of date picker.
     * @return {any} Date range picker settings
     */
    generateInvoiceSearchDateRangePickerOptions( startDate: string, endDate: string, parentElement?: string  ): any {
        return {
            options: {
                parentEl: '#' + parentElement,
                autoApply: true,
                startDate: this.momentService.getMomentDate( startDate ),
                endDate: this.momentService.getMomentDate( endDate ),
                minDate: this.momentService.getMomentDate( reportMinDate ),
                maxDate: this.momentService.getMomentOfAfterMonths( maximumNumberOfFutureMonths ),
                showDropdowns: true,
                dateLimit: {
                    days: monthlyReportMaxDays
                },
                ranges: this.reportRanges,
                opens: 'center',
                buttonClasses: ['btn'],
                format: this.momentService.defaultDateFormat,
                separator: this.momentService.dateRangeSeparator,
                locale: {
                    format: this.momentService.longMonthFormat
                },
                alwaysShowCalendars: true,
                linkedCalendars: false
            },
            range: this.momentService.generateDateRange( startDate, endDate, this.momentService.longDateFormat)
        };
    }

    /**
     * Generate the date picker options.
     * @param {string} date in format 'YYYY-MM-DD'.
     * @return {any} Date picker settings
     */
    generateDateSinglePickerOptions( date: string ): any {
        return {
            options: {
                singleDatePicker: true,
                startDate: this.momentService.getMomentDate( date ),
                endDate: this.momentService.getMomentDate( date ),
                locale: {
                    format: this.momentService.defaultDateFormat
                },
                linkedCalendars: !this.isMobile
            },
            date
        };
    }
    /**
     * Generate the date range picker ai optimizer options.
     * @param {string} Start date in format 'YYYY-MM-DD'.
     * @param {string} End date in format 'YYYY-MM-DD'.
     * @param {number} periodFrom period day from
     * @param {number} periodTo period day to
     * @return {any} Date range picker settings
     */
     generateDateRangePickerAiOptimizerOptions( startDate: string, endDate: string, periodFrom: number, periodTo: number): any {
        const momentDateDayBefore = this.momentService.getMomentDateDaysBefore( 1 );
        return {
            options: {
                autoApply: true,
                startDate: this.momentService.getMomentDate( startDate ),
                endDate: this.momentService.getMomentDate( endDate ),
                minDate: this.momentService.getMomentDateDaysBefore( aiOptimizerMinDays ),
                maxDate: this.momentService.getMomentDateDaysBefore( periodTo ),
                dateLimit: {
                    days: periodFrom
                },
                ranges: {
                    "Yesterday": [ momentDateDayBefore, momentDateDayBefore ],
                    "Last 7 Days": [ this.momentService.getMomentDateDaysBefore( 7 ), momentDateDayBefore ],
                    "Last 14 Days": [ this.momentService.getMomentDateDaysBefore( 14 ), momentDateDayBefore ],
                    "Last 30 Days": [ this.momentService.getMomentDateDaysBefore( 30 ), momentDateDayBefore ],
                    "This Week": [ this.momentService.getMomentStartDateOfThisWeek(), momentDateDayBefore ],
                    "Last Week": [ this.momentService.getMomentStartDateOfLatestWeeks( 1 ), this.momentService.getMomentEndDateOfLatestWeeks( 1 ) ],
                    "This Month": [ this.momentService.getMomentStartDateOfThisMonth(), momentDateDayBefore],
                    "Last Month": [ this.momentService.getMomentStartDateOfLatestMonths( 1 ), this.momentService.getMomentEndDateOfLatestMonths( 1 ) ],
                },
                opens: "center",
                buttonClasses: ["btn"],
                format: this.momentService.defaultDateFormat,
                separator: this.momentService.dateRangeSeparator,
                locale: {
                    format: this.momentService.longDateFormat
                },
                alwaysShowCalendars: true,
                linkedCalendars: !this.isMobile
            },
            range: this.momentService.generateDateRange( startDate, endDate, this.momentService.longDateFormat )
        };
    }

    /**
     Generate the date range picker options.
     * @param {string} Start date in format 'YYYY-MM-DD'.
     * @param {string} End date in format 'YYYY-MM-DD'.
     * @param {number} periodFrom period day from
     * @param {number} periodTo period day to
     * @return {any} Date range picker settings
     */
    generateDateRangePickerOptions(startDate: string, endDate: string, periodTo: number, maxPeriodDays: number ): any {
        const ranges = this.getDateRanges();
        return {
            options: {
                autoApply: true,
                startDate: this.momentService.getMomentDate(startDate),
                endDate: this.momentService.getMomentDate(endDate),
                minDate: this.momentService.getMomentDate(reportMinDate),
                maxDate: this.momentService.getMomentDateDaysBefore(periodTo),
                dateLimit: {
                    days: maxPeriodDays
                },
                ranges,
                opens: "center",
                buttonClasses: ["btn"],
                format: this.momentService.defaultDateFormat,
                separator: this.momentService.dateRangeSeparator,
                locale: {
                    format: this.momentService.longDateFormat
                },
                alwaysShowCalendars: true,
                linkedCalendars: !this.isMobile
            },
            range: this.momentService.generateDateRange(startDate, endDate, this.momentService.longDateFormat)
        };
    }

    /**
     * Generate the date range picker options for report search.
     * @param {string} Start date in format 'YYYY-MM-DD'.
     * @param {string} End date in format 'YYYY-MM-DD'.
     * @param {string} parentElement Parent element of date picker.
     */
    generateOptionsForReportSearch( startDate: string, endDate: string, parentElement?: string ): any {
        const ranges = this.getDateRanges();
        return {
            options: {
                parentEl: '#' + parentElement,
                autoApply: true,
                startDate: this.momentService.getMomentDate( startDate ),
                endDate: this.momentService.getMomentDate( endDate ),
                minDate: this.momentService.getMomentDate( reportMinDate ),
                maxDate: this.momentService.getMomentOfAfterMonths( maximumNumberOfFutureMonths ),
                showDropdowns: false,
                dateLimit: {
                    days: dailyReportMaxDays
                },
                ranges,
                opens: 'center',
                buttonClasses: ['btn'],
                format: this.momentService.defaultDateFormat,
                separator: this.momentService.dateRangeSeparator,
                locale: {
                    format: this.momentService.longDateFormat
                },
                alwaysShowCalendars: true,
                showCustomRangeLabel: true,
                linkedCalendars: false,
            },
            range: this.momentService.generateDateRange( startDate, endDate, this.momentService.longDateFormat )
        };
    }

    generateDateRanges( labels: string[] ): any {
        return labels.reduce( ( acc: DateRange, label: string ) => {
            acc[label] = this.convertToArray(this.quickRangeItems[label]);
            return acc;
        }, {} );
    }

    private convertToArray( dateRange: DateRange): string[] {
        const fromDate = this.momentService.formatDate(dateRange.fromDate, this.momentService.defaultDateFormat);
        const toDate = this.momentService.formatDate(dateRange.toDate, this.momentService.defaultDateFormat);
        return [fromDate, toDate];
    }
}
