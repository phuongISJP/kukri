import { Injectable } from '@angular/core';
import { PercentPipe, DatePipe } from '@angular/common';
import { MomentService } from './moment.service';
import {
    googleChartsMediumDateFormat,
    googleChartsTablePercentageNumberFormat,
    googleChartsTableEmptyValue,
    googleChartsChartColumn,
    googleChartsLineChart,
    googleChartsChartSerieColor,
    googleChartsChartComparisonSerieColor,
    googleChartsChartVAixsGridNumber,
    googleChartsChartVAixsGridlinesOptions,
    googleChartsChartPercentageFormat,
    googleChartsChartIntegerFormat,
    googleChartsChartTooltipSeparator,
    googleChartsChartPercentageDecimalDigit
} from '../../constants';

@Injectable()
export class GoogleChartsService {
    constructor( private percentPipe: PercentPipe, private datePipe: DatePipe, private momentService: MomentService ) { }

    /**
     * Transform a json array to an array in google charts data table format. 
     * @param {any[]} A json array.
     * @param {string[]} A column name array.
     * @return {any[][]} An array in google charts data table format.
     */
    jsonArrayToDataTable( jsonArray: any[], columnNames: string[] ): any[][] {
        // Init
        let dataTableArray: any[][] = new Array( jsonArray.length );

        // Generate data rows
        for ( let i: number = 0; i < jsonArray.length; i++ ) {
            dataTableArray[i] = [];

            for ( let columnName of columnNames ) {
                dataTableArray[i].push( jsonArray[i][columnName] );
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
    jsonArraysToComparisonDataTable(
        selectedJsonArray: any[],
        comparisonJsonArray: any[],
        majorAxisColumnName: string,
        columnName: string,
        comparisonColumnName: string,
        isColumnPercentageType: boolean,
        isComparisonColumnPercentageType: boolean ): any[][] {

        // Init
        let majorJsonArray: any[];
        if ( selectedJsonArray.length > comparisonJsonArray.length ) {
            majorJsonArray = selectedJsonArray;
        } else {
            majorJsonArray = comparisonJsonArray;
        }
        let dataTableArray: any[][] = new Array( majorJsonArray.length );

        // Generate data rows
        for ( let i: number = 0; i < majorJsonArray.length; i++ ) {
            dataTableArray[i] = [];

            // Major axis
            dataTableArray[i].push( majorJsonArray[i][majorAxisColumnName] );

            // Selected data
            if ( i < selectedJsonArray.length ) {
                dataTableArray[i].push( selectedJsonArray[i][columnName] );
                dataTableArray[i].push( this.generateTooltip( selectedJsonArray[i][majorAxisColumnName], selectedJsonArray[i][columnName], isColumnPercentageType ) );
            } else {
                dataTableArray[i].push( 0 );
                dataTableArray[i].push( '' );
            }

            // Data for comparison
            if ( i < comparisonJsonArray.length ) {
                dataTableArray[i].push( comparisonJsonArray[i][comparisonColumnName] );
                dataTableArray[i].push( this.generateTooltip( comparisonJsonArray[i][majorAxisColumnName], comparisonJsonArray[i][comparisonColumnName], isColumnPercentageType ) );
            } else {
                dataTableArray[i].push( 0 );
                dataTableArray[i].push( '' );
            }
        };

        return dataTableArray;
    }

    /**
     * Generate chart options for comparison chart. 
     * @param {any[][]} An array in google charts chart data format.
     * @param {number} The column index number of a selected serie.
     * @param {number} The column index number of a serie for comparison.
     * @param {string} The name of a selected serie.
     * @param {string} The name of a serie for comparison.
     * @param {boolean} The selected serie and the serie for comparison are the same one or not.
     * @param {boolean} Data is compared in date range comparison.
     * @return {any} Chart options.
     */
    generateComparisonChartOptions(
        data: any[][],
        isColumnPercentageType: boolean,
        isComparisonColumnPercentageType: boolean,
        serieNameDisplay: string,
        comparisonSerieNameDisplay: string,
        isTheSameSerie: boolean,
        isDateRangeComparison: boolean ): any {
        let options: any = googleChartsLineChart.options;

        options.vAxes = this.generateVAxesOptions( data, isColumnPercentageType, isComparisonColumnPercentageType, serieNameDisplay, comparisonSerieNameDisplay, isTheSameSerie );
        options.hAxis = this.generateHAxisOptions( isDateRangeComparison );

        return options;
    }

    /**
     * Format the data of target column to a percentage of a number . 
     * @param {any[][]} A data array for data table.
     * @param {number} The Index number of the target column.
     */
    formatToPercentageForTable( data: any[][], columnIndexNumbers: number[] ): void {
        for ( let i: number = 0; i < data.length; i++ ) {
            for ( let columnIndex of columnIndexNumbers ) {
                if ( Number( data[i][columnIndex] ) > 1 ) {
                    data[i][columnIndex] = googleChartsTableEmptyValue;
                } else {
                    data[i][columnIndex] = this.percentPipe.transform( data[i][columnIndex], googleChartsTablePercentageNumberFormat );
                }
            }
        }
    }

    /**
     * Format the data of target column to a percentage of a number . 
     * @param {any[][]} A data array for data table.
     * @param {number} The Index number of the target column.
     */
    formatToPercentageForChart( data: any[][], columnIndexNumbers: number[] ): void {
        for ( let i: number = 0; i < data.length; i++ ) {
            for ( let columnIndex of columnIndexNumbers ) {
                if ( Number( data[i][columnIndex] ) > 1 ) {
                    data[i][columnIndex] = 1;
                }
            }
        }
    }

    /**
     * Format the data of target column to a date 
     * @param {any[][]} A data array for data table.
     * @param {number} The Index number of the target column. (Major colulmn index number 0 by default)
     */
    formatToDate( data: any[][], columnIndexNumbers: number[] ): void {
        let date: Date;

        for ( let i: number = 0; i < data.length; i++ ) {
            for ( let columnIndex of columnIndexNumbers ) {
                date = new Date( data[i][columnIndex] );
                date.setHours( 0, 0, 0, 0 );
                data[i][columnIndex] = date;
            }
        }
    }

    private generateVAxesOptions( data: any[][], isColumnPercentageType: boolean, isComparisonColumnPercentageType: boolean, serieNameDisplay: string, comparisonSerieNameDisplay: string, isTheSameSerie: boolean ): any {
        let values: number[] = this.getColumnValuesByColumnIndex( data, googleChartsChartColumn.column );
        let comparisonValues: number[] = this.getColumnValuesByColumnIndex( data, googleChartsChartColumn.comparisonColumn );

        if ( isTheSameSerie ) {
            let yAxisFormat: string = this.generateYAxisFormat( isColumnPercentageType )
            let maxYAxisValue: number = this.generateYAxisMax( [...values, ...comparisonValues], isColumnPercentageType )

            return [{
                title: serieNameDisplay,
                textStyle: { color: googleChartsChartSerieColor },
                viewWindow: {
                    min: 0,
                    max: maxYAxisValue
                },
                gridlines: googleChartsChartVAixsGridlinesOptions,
                format: yAxisFormat
            },
            {
                title: comparisonSerieNameDisplay,
                textStyle: { color: googleChartsChartComparisonSerieColor },
                viewWindow: {
                    min: 0,
                    max: maxYAxisValue
                },
                gridlines: googleChartsChartVAixsGridlinesOptions,
                format: yAxisFormat
            }];
        } else {

            return [{
                title: serieNameDisplay,
                textStyle: { color: googleChartsChartSerieColor },
                viewWindow: {
                    min: 0,
                    max: this.generateYAxisMax( values, isColumnPercentageType )
                },
                gridlines: googleChartsChartVAixsGridlinesOptions,
                format: this.generateYAxisFormat( isColumnPercentageType )
            },
            {
                title: comparisonSerieNameDisplay,
                textStyle: { color: googleChartsChartComparisonSerieColor },
                viewWindow: {
                    min: 0,
                    max: this.generateYAxisMax( comparisonValues, isComparisonColumnPercentageType )
                },
                gridlines: googleChartsChartVAixsGridlinesOptions,
                format: this.generateYAxisFormat( isComparisonColumnPercentageType )
            }];
        }
    }

    private getColumnValuesByColumnIndex( data: any[][], columnIndex: number ): number[] {
        let columnValues: number[] = new Array( data.length );

        for ( let i: number = 0; i < data.length; i++ ) {
            columnValues[i] = data[i][columnIndex];
        }

        return columnValues;
    }

    private generateHAxisOptions( isDateRangeComparison: boolean ): any {
        if ( isDateRangeComparison ) {
            return {
                textPosition: 'none'
            }
        } else {
            return {
                format: googleChartsMediumDateFormat
            }
        }
    }

    private generateYAxisMax( values: number[], isPercentageType: boolean ): number {
        if ( !isPercentageType ) {
            values.push( googleChartsChartVAixsGridNumber );
        }

        let maxValue = Math.max.apply( null, values );

        if ( isPercentageType ) {
            return maxValue == 0 ? 1 : maxValue;
        } else {
            return maxValue;
        }
    }

    private generateYAxisFormat( isPercentageType: boolean ): string {
        if ( isPercentageType ) {
            return googleChartsChartPercentageFormat;
        } else {
            return googleChartsChartIntegerFormat;
        }
    }

    private generateTooltip( date: string, value: number, isPercentageType ) {
        let tooltipDate: string = this.momentService.getMomentDate( date ).format( this.momentService.mediumDateFormat );
        let tooltipValue: string;
        
        if (isPercentageType) {
            tooltipValue = ( value * 100 ).toFixed( googleChartsChartPercentageDecimalDigit ) + '%';
        } else {
            tooltipValue = value.toString();
        }
    
        
        return `${tooltipValue} (${tooltipDate})`;
    }
}