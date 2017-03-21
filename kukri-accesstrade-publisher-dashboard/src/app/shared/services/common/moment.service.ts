import { Injectable } from '@angular/core';
import * as moment from 'moment';

@Injectable()
export class MomentService {
    readonly week: any = 'week';
    readonly month: any = 'month';
    readonly days: any = 'days';
    readonly longDateFormat: string = 'MMM DD, YYYY';
    readonly mediumDateFormat: string = 'MMM DD';
    readonly defaultDateFormat: string = 'YYYY-MM-DD';
    readonly dateRangeSeparator: string = ' ~ ';

    /**
     * Generate a number of unix time in seconds.
     * @return {number} A number of unix time in seconds.
     */
    getUnixTimeInSeconds(): number {
        return moment().unix();
    }

    /**
     * Generate a date range string by start/end date and a specified date format. 
     * @param {string} Start date in default date format.
     * @param {string} End date in default date format.
     * @param {string} A specified date format.
     * @return {string} A string of date range.
     */
    generateDateRange( startDate, endDate, dateFormat ): string {
        return this.getMomentDate( startDate ).format( dateFormat )
            + this.dateRangeSeparator
            + this.getMomentDate( endDate ).format( dateFormat );
    }

    /**
     * Format the date by default format.
     * @param {any} Date with type 'moment'.
     * @return {any} Date of a day in default format.
     */
    formatDate( momentDate: any ): string {
        return momentDate.format( this.defaultDateFormat );
    }

    /**
     * Get the date of today in default format.
     * @return {any} Date of today in default format.
     */
    getDateToday(): string {
        return this.formatDate( this.getMomentDateToday() );
    }

    /**
     * Get the date of a day n days before in default format.
     * @param {string} Number of the days before.
     * @return {any} Date of a day in default format.
     */
    getDateDaysBefore( numberOfDaysBefore: number ): string {
        return this.formatDate( this.getMomentDateDaysBefore( numberOfDaysBefore ) );
    }

    /**
     * Get the date of today with type 'moment'.
     * @return {any} Date of today with type 'moment'.
     */
    getMomentDateToday(): any {
        return moment();
    }

    /**
     * Get the date of a specified day with type 'moment'.
     * @param {string} Date in default format.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentDate( date ): any {
        return moment( date );
    }

    /**
     * Get the date of a day n days before with type 'moment'.
     * @param {string} Number of the days before.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentDateDaysBefore( numberOfDaysBefore: number ): any {
        return moment().subtract( numberOfDaysBefore, this.days );
    }


    /**
     * Get the start date of this week with type 'moment'.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentStartDateOfThisWeek(): any {
        return moment().startOf( this.week );
    }

    /**
     * Get the end date of this week with type 'moment'.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentEndDateOfThisWeek(): any {
        return moment().endOf( this.week );
    }

    /**
     * Get the start date of latest weeks with type 'moment'.
     * @param {string} Number of the latest weeks.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentStartDateOfLatestWeeks( numberOfLatestWeeks: number ): any {
        return moment().subtract( numberOfLatestWeeks, this.week ).startOf( this.week );
    }

    /**
     * Get the end date of latest weeks with type 'moment'.
     * @param {string} Number of the latest weeks.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentEndDateOfLatestWeeks( numberOfLatestWeeks: number ): any {
        return moment().subtract( numberOfLatestWeeks, this.week ).endOf( this.week );
    }

    /**
     * Get the start date of this month with type 'moment'.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentStartDateOfThisMonth(): any {
        return moment().startOf( this.month );
    }

    /**
     * Get the end date of this month with type 'moment'.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentEndDateOfThisMonth(): any {
        return moment().endOf( this.month );
    }

    /**
     * Get the start date of latest months with type 'moment'.
     * @param {string} Number of the latest months.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentStartDateOfLatestMonths( numberOfLatestMonths: number ): any {
        return moment().subtract( numberOfLatestMonths, this.month ).startOf( this.month );
    }

    /**
     * Get the end date of latest months with type 'moment'.
     * @param {string} Number of the latest months.
     * @return {any} Date of a day with type 'moment'.
     */
    getMomentEndDateOfLatestMonths( numberOfLatestMonths: number ): any {
        return moment().subtract( numberOfLatestMonths, this.month ).endOf( this.month );
    }
}

