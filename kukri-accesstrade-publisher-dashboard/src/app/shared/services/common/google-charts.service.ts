import { Injectable } from '@angular/core';
import { PercentPipe, DatePipe } from '@angular/common';
import { reportColumnName, googleChartsLineChart, googleChartsSerieColor, googleChartsComparisonSerieColor, googleChartsPercentageNumberFormat, googleChartsOptionsCompareDifferentSeries, googleChartsOptionsCompareSameSeries, googleChartsMediumDateFormat } from '../../constants';

@Injectable()
export class GoogleChartsService {
    readonly

    constructor( private percentPipe: PercentPipe, private datePipe: DatePipe ) { }

    /**
     * Transform a json array to an array in google charts data table format. 
     * @param {any[]} A json array.
     * @param {string[]} A column name array.
     * @return {any[][]} An array in google charts data table format.
     */
    jsonArrayToDataTable( jsonArray: any[], columnNames: string[] ): any[][] {
        // Init
        let dataTableArray: any[][] = new Array( jsonArray.length + 1 );

        // Generate header    
        dataTableArray[0] = columnNames;

        // Generate data rows
        for ( let i: number = 0; i < jsonArray.length; i++ ) {
            dataTableArray[i + 1] = [];

            for ( let columnName of columnNames ) {
                dataTableArray[i + 1].push( jsonArray[i][columnName] );
            }
        };

        return dataTableArray;
    }

    /**
     * Combine two json arrays to an array in google charts data table format. 
     * @param {any[]} A json array of selected data.
     * @param {any[]} A json array of data for comparison.
     * @param {string} Name of majar axis.
     * @param {string} Name of selected data.
     * @param {string} Name of data for comparison.
     * @return {any[][]} An array in google charts data table format.
     */
    jsonArraysToComparisonDataTable( selectedJsonArray: any[], comparisonJsonArray: any[], majorAxisColumnName: string, columnName: string, comparisonColumnName: string ): any[][] {
        // Init
        let majorJsonArray: any[];
        if ( selectedJsonArray.length > comparisonJsonArray.length ) {
            majorJsonArray = selectedJsonArray;
        } else {
            majorJsonArray = comparisonJsonArray;
        }
        let dataTableArray: any[][] = new Array( majorJsonArray.length + 1 );

        // Generate header
        let columnNames = [majorAxisColumnName, columnName, comparisonColumnName];
        dataTableArray[0] = columnNames;

        // Generate data rows
        for ( let i: number = 0; i < majorJsonArray.length; i++ ) {
            dataTableArray[i + 1] = [];

            // Major axis
            dataTableArray[i + 1].push( majorJsonArray[i][majorAxisColumnName] );

            // Selected data
            if ( i < selectedJsonArray.length ) {
                dataTableArray[i + 1].push( selectedJsonArray[i][columnName] );
            } else {
                dataTableArray[i + 1].push( 0 );
            }

            // Data for comparison
            if ( i < comparisonJsonArray.length ) {
                dataTableArray[i + 1].push( comparisonJsonArray[i][comparisonColumnName] );
            } else {
                dataTableArray[i + 1].push( 0 );
            }
        };

        return dataTableArray;
    }

    /**
     * Generate chart options for comparison chart. 
     * @param {string} The name of a selected serie.
     * @param {string} The name of a serie for comparison.
     * @return {any} Chart options.
     */
    generateComparisonChartOptions( serieName: string, comparisonSerieName: string, isTheSameSerie: boolean, isInDateRangeComparison: boolean ): any {
        let options: any = googleChartsLineChart.options;
        options.vAxes = [
            { title: serieName, textStyle: { color: googleChartsSerieColor } },
            { title: comparisonSerieName, textStyle: { color: googleChartsComparisonSerieColor } }
        ];

//        if ( isTheSameSerie ) {
//            options.series = googleChartsOptionsCompareSameSeries;
//        } else {
//            options.series = googleChartsOptionsCompareDifferentSeries;
//        }

        if ( isInDateRangeComparison ) {
            options.hAxis = {
                textPosition: 'none'
            }
        } else {
            options.hAxis = {
                format: googleChartsMediumDateFormat
            }
        }

        console.log(options);
        
        return options;
    }

    /**
     * Format the data of target column to a percentage of a number . 
     * @param {any[][]} A data array for data table.
     * @param {number} The Index number of the target column.
     */
    formatToPercentage( data: any[][], columnIndex: number ): void {
        for ( let i: number = 1; i < data.length; i++ ) {
            if ( Number( data[i][columnIndex] ) > 1 ) {
                data[i][columnIndex] = '-';
            } else {
                data[i][columnIndex] = this.percentPipe.transform( data[i][columnIndex], googleChartsPercentageNumberFormat );
            }
        }
    }

    /**
     * Format the data of target column to a date 
     * @param {any[][]} A data array for data table.
     * @param {number} The Index number of the target column.
     */
    formatToDate( data: any[][], columnIndex: number ): void {
        let date: Date;

        for ( let i: number = 1; i < data.length; i++ ) {
            date = new Date( data[i][columnIndex] );
            date.setHours( 0, 0, 0, 0 );
            data[i][columnIndex] = date;
        }
    }
}