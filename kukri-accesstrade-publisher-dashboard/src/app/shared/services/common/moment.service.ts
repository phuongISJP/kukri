import { Injectable } from '@angular/core';
import * as moment from 'moment';
import * as momentTz from 'moment-timezone';

@Injectable()
export class MomentService {
    readonly days: any = 'days';
    readonly week: any = 'week';
    readonly month: any = 'month';
    readonly year: any = 'year';
    readonly longDateFormat: string = 'MMM DD, YYYY';
    readonly mediumDateFormat: string = 'MMM DD';
    readonly defaultDateFormat: string = 'YYYY-MM-DD';
    readonly defaultDateTimeFormat: string = 'YYYY-MM-DD HH:mm:ss';
    readonly slashDateFormat: string = 'YYYY/MM/DD';
    readonly longMonthFormat: string = 'MMM YYYY';
    readonly defaultMonthFormat: string = 'YYYY-MM';
    readonly monthFormat: string = 'YYYYMM';
    readonly dateFormat: string = 'YYYYMMDD';
    readonly dateTimeFormat: string = 'YYYYMMDDHHmmss';
    readonly dateRangeSeparator: string = ' ~ ';
    readonly dateTimeInMinuteFormat: string = 'HH:00, MMM DD';
    readonly formatUTC: string = 'YYYY-MM-DDTHH:mm:ss[Z]';

    /**
     * Generate a number of unix time in seconds.
     * @return A number of unix time in seconds.
     */
    getUnixTimeInSeconds(): number {
        return this.getMoment().unix();
    }

    /**
     * Generate a date range string by start/end date and a specified date format.
     * @return A string of date range.
     * @param startDate Start date of a date range.
     * @param endDate End date of a date range.
     * @param dateFormat given format
     */
    generateDateRange( startDate: string, endDate: string, dateFormat: string ): string {
        return this.getMomentDate( startDate ).format( dateFormat )
            + this.dateRangeSeparator
            + this.getMomentDate( endDate ).format( dateFormat );
    }

    /**
     * Format the date by default format.
     * @param momentDate Date with type 'moment'.
     * @param dateFormat given format
     * @return Formatted date by default format.
     */
    formatDate( momentDate: any, dateFormat: string = this.defaultDateFormat ): string {
        return momentDate.format( dateFormat );
    }

    /**
     * Format the date by default format.
     * @param date given date
     * @param format given format
     * @return Start date of a day in default format.
     */
    getStartDateTimeOfGivenDate( date: string, format: string = this.formatUTC ): string {
        return this.formatDate( moment( date ).startOf( 'day' ), format );
    }

    /**
     * Format the date by default format.
     * @param date given date
     * @param format given format
     * @return End date of a day in default format.
     */
    getEndDateTimeOfGivenDate( date: string, format: string = this.formatUTC ): string {
        return this.formatDate( moment( date ).endOf( 'day' ), format );
    }

    /**
     * Format the month by default format.
     * @param momentDate Date with type 'moment'.
     * @param monthFormat given format
     * @return Month of a day in default format.
     */
    formatMonth( momentDate: any, monthFormat: string = this.defaultMonthFormat ): string {
        return momentDate.format( monthFormat );
    }

    /**
     * Get the date of first day of a month in default format.
     * @param month given month
     * @return Start date of month default format.
     */
    getStartDateOfMonth( month: string ): string {
        return month + '-01';
    }

    /**
     * Get the date of today in default format.
     * @return Date of today in default format.
     */
    getDateToday(): string {
        return this.formatDate( this.getMoment() );
    }

    /**
     * Get the date time of today in 24h datetime format.
     * @return Date time of today in default format.
     */
    getDateTimeToday(): string {
        return this.formatDate( this.getMoment(), this.defaultDateTimeFormat );
    }

    /**
     * Get the date of a day n days before in default format.
     * @return Date of a day in default format.
     * @param numberOfDaysBefore number of days before
     */
    getDateDaysBefore( numberOfDaysBefore: number ): string {
        return this.formatDate( this.getMomentDateDaysBefore( numberOfDaysBefore ) );
    }

    /**
     * Get the date of a specified day with type 'moment'.
     * @return Date of a day with type 'moment'.
     * @param date given date
     */
    getMomentDate( date: string ): any {
        return moment( date );
    }

    /**
     * Get the date of a day n days before with type 'moment'.
     * @return Date time of a day before number of given days with type 'moment'.
     * @param numberOfDaysBefore number of days before
     */
    getMomentDateDaysBefore( numberOfDaysBefore: number ): any {
        return this.getMoment().clone().subtract( numberOfDaysBefore, this.days );
    }

    /**
     * Get the start date of this week with type 'moment'.
     * @return Date time of start day of this week with type 'moment'.
     */
    getMomentStartDateOfThisWeek(): any {
        return this.getMoment().clone().startOf( this.week );
    }

    /**
     * Get the end date of this week with type 'moment'.
     * @return Date time of end day of this week with type 'moment'.
     */
    getMomentEndDateOfThisWeek(): any {
        return this.getMoment().clone().endOf( this.week );
    }

    /**
     * Get the start date of latest weeks with type 'moment'.
     * @return Start date of latest number of weeks with type 'moment'.
     * @param numberOfLatestWeeks number of latest weeks
     */
    getMomentStartDateOfLatestWeeks( numberOfLatestWeeks: number ): any {
        return this.getMoment().clone().subtract( numberOfLatestWeeks, this.week ).startOf( this.week );
    }

    /**
     * Get the end date of latest weeks with type 'moment'.
     * @return Date of a day with type 'moment'.
     * @param numberOfLatestWeeks number of latest weeks
     */
    getMomentEndDateOfLatestWeeks( numberOfLatestWeeks: number ): any {
        return this.getMoment().clone().subtract( numberOfLatestWeeks, this.week ).endOf( this.week );
    }

    /**
     * Get the start date of this month with type 'moment'.
     * @return Date of a day with type 'moment'.
     */
    getMomentStartDateOfThisMonth(): any {
        return this.getMoment().clone().startOf( this.month );
    }

    /**
     * Get the end date of this month with type 'moment'.
     * @return Date of a day with type 'moment'.
     */
    getMomentEndDateOfThisMonth(): any {
        return this.getMoment().clone().endOf( this.month );
    }

    /**
     * Get the end date of month which is the month of given date.
     * @return End day of month of given date.
     * @param date given date
     */
    getEndDateOfMonthByGivenDate( date: string ): string {
        return this.formatDate( moment( date ).endOf( 'month' ) );
    }

    /**
     * Get the start date of latest months with type 'moment'.
     * @return Start date of latest number of months with type 'moment'.
     * @param numberOfLatestMonths number of latest months
     */
    getMomentStartDateOfLatestMonths( numberOfLatestMonths: number ): any {
        return this.getMoment().clone().subtract( numberOfLatestMonths, this.month ).startOf( this.month );
    }

    /**
     * Get the end date of latest months with type 'moment'.
     * @return End date of latest number of months with type 'moment'.
     * @param numberOfLatestMonths number of latest months
     */
    getMomentEndDateOfLatestMonths( numberOfLatestMonths: number ): any {
        return this.getMoment().clone().subtract( numberOfLatestMonths, this.month ).endOf( this.month );
    }

    /**
     * Get the end date of next months with type 'moment'.
     * @return End date of next number of months with type 'moment'.
     * @param numberOfNextMonths number of next months
     */
    getMomentEndDateOfNextMonths( numberOfNextMonths: number ): any {
        return this.getMoment().clone().add( numberOfNextMonths, this.month ).endOf( this.month );
    }

    /**
     * Get the start date of this year with type 'moment'.
     * @return Start date of this year with type 'moment'.
     */
    getMomentStartDateOfThisYear(): any {
        return this.getMoment().clone().startOf( this.year );
    }

    /**
     * Get the end date of this year with type 'moment'.
     * @return End date of this year with type 'moment'.
     */
    getMomentEndDateOfThisYear(): any {
        return this.getMoment().clone().endOf( this.year );
    }

    /**
     * Get the start date of latest years with type 'moment'.
     * @return Start date of latest years with type 'moment'.
     * @param numberOfLatestYears number of latest years
     */
    getMomentStartDateOfLatestYears( numberOfLatestYears: number ): any {
        return this.getMoment().clone().subtract( numberOfLatestYears, this.year ).startOf( this.year );
    }

    /**
     * Get the end date of latest years with type 'moment'.
     * @return End date of latest years with type 'moment'.
     * @param numberOfLatestYears number of latest years
     */
    getMomentEndDateOfLatestYears( numberOfLatestYears: number ): any {
        return this.getMoment().clone().subtract( numberOfLatestYears, this.year ).endOf( this.year );
    }

    /**
     * Get the month n months before in default format.
     * @return Month of n months before in default format.
     * @param numberOfMonthsBefore number of months before
     */
    getMonthMonthsBefore( numberOfMonthsBefore: number ): string {
        return this.formatMonth( this.getMomentStartDateOfLatestMonths( numberOfMonthsBefore ) );
    }

    /**
     * Get the month of today in default format.
     * @return Month of today in default format.
     */
    getMonthToday(): string {
        return this.formatMonth( this.getMoment().clone() );
    }

    /**
     * Get the month of date in specified format.
     * @return Month of date in specified format.
     */
    getMonthOfDateWithFormat( date: string, monthFormat: string ): string {
        return this.formatMonth( this.getMomentDate( date ), monthFormat );
    }

    /**
     * Returns incremented date by days with formatted string as 'YYYY-MM-DD'.
     * @param date Date in default format
     * @param duration of days to add
     * @return incremented date by days with formatted string as 'YYYY-MM-DD'
     */
    addDays( date: string, duration: number ): string {
        return this.formatDate( moment( date ).add( duration, this.days ) );
    }

    /**
     * Get the incremented date by days with type 'moment.Moment'.
     * @param date Date in default format
     * @param zoneId of publisher's country.
     * @param duration of days to add
     * @return the incremented date by days with type 'moment.Moment'.
     */
    addDaysWithTimezone( date: string | any, zoneId: string, duration: number ): moment.Moment {
        return momentTz.tz( date, zoneId ).add( duration, 'days' );
    }

    /**
     * Get the incremented date by months with type 'moment.Moment'.
     * @param date Date in default format
     * @param zoneId of publisher's country.
     * @param duration of months to add.
     * @return the incremented date by months with type 'moment.Moment'.
     */
    addMonthsWithTimezone( date: string, zoneId: string, duration: number ): moment.Moment {
        return momentTz.tz( date, zoneId ).add( duration, 'months' );
    }

    /**
     * Returns the period of days between 'startDate' and 'endDate'.
     * @return the period of days between 'startDate' and 'endDate'
     * @param startDate Date in default format
     * @param endDate Date in default format
     */
    getPeriodOfDays( startDate: string, endDate: string ): number {
        return moment( endDate ).diff( startDate, this.days );
    }

    /**
     * Returns the period of months between 'startDate' and 'endDate'.
     * @return the period of months between 'startDate' and 'endDate'
     * @param startDate Date in default format
     * @param endDate Date in default format
     */
    getPeriodOfMonths( startDate: string, endDate: string ): number {
        return moment( endDate ).diff( startDate, this.month );
    }

    /**
     * Get the date of today with type 'moment'.
     * @return Date of today with type 'moment'.
     */
    getMoment(): any {
        return moment();
    }

    /**
     * Return the date of after months by 'numberOfMonthsAfter'.
     * @return Date of after month by 'numberOfMonthsAfter' with type 'moment'.
     * @param numberOfMonthsAfter number of months after
     */
    getMomentOfAfterMonths(numberOfMonthsAfter: number): any {
        return this.getMoment().add(numberOfMonthsAfter, this.month);
    }

    /**
     * Returns the formatted start date of previous month by 'numberOfMonthsBefore'.
     * @return the formatted start date of previous month by 'numberOfMonthsBefore'
     * @param date Date in default format
     * @param numberOfMonthsBefore of month to subtract
     */
    getStartDateOfPreviousMonth( date: string, numberOfMonthsBefore: number ): string {
        return this.formatDate( this.getMomentDate( date ).subtract( numberOfMonthsBefore,
                this.month ).startOf( this.month ) );
    }

    /**
     * Returns the formatted month of previous month by 'numberOfMonthsBefore'.
     * @param numberOfMonthsBefore of month to subtract
     * @param format of month to subtract
     * @return the formatted month of previous month by 'numberOfMonthsBefore'
     */
    getMonthOfPreviousMonth( numberOfMonthsBefore: number, format: string = this.defaultMonthFormat): string {
        return this.formatMonth( this.getMoment( ).subtract( numberOfMonthsBefore,
            this.month ).startOf( this.month ), format );
    }

    /**
     * Returns the formatted end date of previous month by 'numberOfMonthsBefore'.
     * @return the formatted end date of previous month by 'numberOfMonthsBefore'
     * @param date Date in default format
     * @param numberOfMonthsBefore of month to subtract
     */
    getEndDateOfPreviousMonth( date: string, numberOfMonthsBefore: number ): string {
        return this.formatDate( this.getMomentDate( date ).subtract( numberOfMonthsBefore,
                this.month ).endOf( this.month ) );
    }

    /**
     * Get the date of today with type 'moment.Moment' by given the zone ID.
     * @param zoneId of publisher's country.
     * @return Date of today with type 'moment.Moment' by given the zone ID
     */
    getDateTimeWithTimezone( zoneId: string ): moment.Moment {
        return this.getMoment().tz( zoneId );
    }

    /**
     * Returns the boolean compare between 'fromMomentDate' and 'toMomentDate'.
     * @param targetDate target date to compare
     * @param fromDate from date to be compared with targetDate
     * @param toDate to date to be compared with targetDate
     * @return the boolean compare between 'fromMomentDate' and 'toMomentDate'
     */
    compareIsBetweenTwoDates( targetDate: any, fromDate: any, toDate: any ): boolean {
        const momentTargetDate = this.getMomentDate( targetDate );
        const momentFromDate = this.getMomentDate( fromDate );
        const momentToDate = this.getMomentDate( toDate );
        return momentTargetDate.isSameOrAfter( momentFromDate, 'day' ) &&
            momentTargetDate.isSameOrBefore( momentToDate, 'day' );
    }

    /**
     * Returns date parameter for day.
     * @param date - the raw date.
     * @param zoneId of publisher's country.
     * @param numberOfDays - number of days need to be added.
     * @return encoded date with timezone
     */
    createDateParameter(date: string | any, zoneId: string, numberOfDays: number = 0) {
        const dateTime = this.addDaysWithTimezone(date, zoneId, numberOfDays);
        return this.encodeURIComponent(dateTime.format());
    }

    /**
     * Returns encoded string.
     * @param str - the string to encode
     * @return encoded string
     */
    encodeURIComponent( str: string ) {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, ( c ) => {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        } );
    }
}
