import { Injectable } from '@angular/core';
import { PercentPipe, DatePipe } from '@angular/common';
import { MomentService } from './moment.service';
import { MonthlyDeviceReport } from '../../models';
import {
    googleChartsMediumDateFormat,
    googleChartsTable,
    googleChartsTablePercentageNumberFormat,
    googleChartsTableEmptyValue,
    googleChartsChartColumn,
    googleChartsLineChart,
    googleChartsBarChartColumn,
    googleChartsBarChart,
    googleChartsPieChart,
    googleChartsPieChartColumn,
    googleChartsChartSeriesColor,
    googleChartsChartComparisonSeriesColor,
    googleChartsChartVAixsGridNumber,
    googleChartsChartVAixsGridlinesOptions,
    googleChartsChartPercentageFormat,
    googleChartsChartIntegerFormat,
    googleChartsChartPercentageDecimalDigit,
    googleChartsChartTooltipColumn,
    monthlyDeviceReportColumnName,
    monthlyDeviceReportTableColumnNames,
    deviceReportDeviceType,
    deviceReportDeviceTypes,
    monthlyDeviceReportPageSize,
    reportColumnType
} from '../../constants';

@Injectable()
export class GoogleChartsService {
    constructor( private percentPipe: PercentPipe, private datePipe: DatePipe, private momentService: MomentService ) { }

    /**
     * Get google charts bar chart options. 
     * @param {any[]} A json array.
     * @param {any[]} A json array fro comparison.
     * @param {string} Start date.
     * @param {string} End date.
     * @param {string} Start date for comparison.
     * @param {string} End date for comparison.
     * @param {string} Date format of start/end date.
     * @param {string} The column name of major axis.
     * @param {string} The series name.
     * @param {string} The series name for comparison.
     * @param {boolean} Whether the column will be shown in percentage or not.
     * @param {boolean} Whether the column for comparison will be shown in percentage or not.
     * @param {boolean} Whether the reports are in date range comparison or not.
     * @return {Object} Generated google charts bar chart options.
     */
    getComparisonChartOptions(
        report: any[],
        comparisonReport: any[],
        from: string,
        to: string,
        compareFrom: string,
        compareTo: string,
        dateFormat: string,
        chartMajorAxis: string,
        chartSeriesName: string,
        comparisonChartSeriesName: string,
        isColumnPercentageType: boolean,
        isComparisonColumnPercentageType: boolean,
        isRangeComparison: boolean) {

        let data: any[][] = this.jsonArraysToDataTableForComparisonChart(
            report,
            comparisonReport,
            chartMajorAxis,
            this.momentService.longMonthFormat,
            chartSeriesName,
            comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType );
        this.formatToDate( data, [googleChartsChartColumn.majorColumn] );
        if ( isColumnPercentageType ) {
            this.formatToPercentageForChart( data, [googleChartsChartColumn.column] );
        }
        if ( isComparisonColumnPercentageType ) {
            this.formatToPercentageForChart( data, [googleChartsChartColumn.comparisonColumn] );
        }

        let isTheSameSeries: boolean = isRangeComparison || chartSeriesName == comparisonChartSeriesName;
        let chartSeriesNameDisplay: string;
        let comparisonChartSeriesNameDisplay: string;
        if ( isRangeComparison ) {
            chartSeriesNameDisplay = this.momentService.generateDateRange( from, to, dateFormat );
            comparisonChartSeriesNameDisplay = this.momentService.generateDateRange( compareFrom, compareTo, dateFormat );
        } else {
            chartSeriesNameDisplay = chartSeriesName;
            comparisonChartSeriesNameDisplay = comparisonChartSeriesName;
        }

        data.unshift( [chartMajorAxis, chartSeriesName, googleChartsChartTooltipColumn, comparisonChartSeriesName, googleChartsChartTooltipColumn] );

        return {
            chartType: googleChartsLineChart.chartType,
            dataTable: data,
            options: this.generateComparisonChartOptions(
                data,
                isColumnPercentageType,
                isComparisonColumnPercentageType,
                chartSeriesNameDisplay,
                comparisonChartSeriesNameDisplay,
                isTheSameSeries,
                isRangeComparison )
        };
    }

    /**
     * Get google charts table options. 
     * @param {any[]} A json array.
     * @param {string[]} The column names of the table.
     * @param {enum} The column columns definition.
     * @return {Object} Generated google charts table options.
     */
    getTableOptions( report: any[], columnNames: string[], reportColumnName: any ): Object {
        let data: any[][] = this.jsonArrayToDataTable( report, columnNames );
        let dateColumnIndexNumbers: number[] = [];
        let monthColumnIndexNumbers: number[] = [];
        let percentageColumnIndexNumbers: number[] = [];
        
        for ( let j: number = 0; j < columnNames.length; j++ ) {
            if ( reportColumnType.date.indexOf( columnNames[j] ) >= 0 ) {
                dateColumnIndexNumbers.push( reportColumnName[columnNames[j]] );
            } else if ( reportColumnType.month.indexOf( columnNames[j] ) >= 0 ) {
                monthColumnIndexNumbers.push( reportColumnName[columnNames[j]] );
            } else if ( reportColumnType.percentage.indexOf( columnNames[j] ) >= 0 ) {
                percentageColumnIndexNumbers.push( reportColumnName[columnNames[j]] );
            }
        }
        
        this.formatToDate( data, dateColumnIndexNumbers );
        this.formatToMonth( data, monthColumnIndexNumbers );
        this.formatToPercentageForTable( data, percentageColumnIndexNumbers );
        
        data.unshift( columnNames );

        return {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
        };
    }

    /**
     * Get google charts monthly device table options. 
     * @param {MonthlyDeviceReport[]} A json array.
     * @return {Object} Generated google charts monthly device table options.
     */
    getMonthlyDeviceTableOptions( reports: MonthlyDeviceReport[] ): Object {
        let data: any[][] = this.jsonArrayToMonthlyDeviceDataTable( reports );
    
        let percentageColumnIndexNumbers: number[] = [];
        for ( let j: number = 0; j < monthlyDeviceReportTableColumnNames.length; j++ ) {
            if ( reportColumnType.percentage.indexOf( monthlyDeviceReportTableColumnNames[j] ) >= 0 ) {
                percentageColumnIndexNumbers.push( monthlyDeviceReportColumnName[monthlyDeviceReportTableColumnNames[j]] );
            }
        }
        this.formatToPercentageForTable( data, percentageColumnIndexNumbers );
        
        data.unshift( monthlyDeviceReportTableColumnNames );

        let options: any = googleChartsTable.options;
        options.pageSize = monthlyDeviceReportPageSize;

        return {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: options
        };
    }

    /**
     * Get google charts bar chart options. 
     * @param {any[]} A json array.
     * @param {string} The column name of major axis.
     * @param {string} The series name.
     * @param {boolean} Whether the column will be shown in percentage or not.
     * @param {number} The max number of bars to show.
     * @return {Object} Generated google charts bar chart options.
     */
    getBarChartOptions( report: any[], chartMajorAxis: string, chartSeriesName: string, isColumnPercentageType: boolean, maxBarNumber: number ): Object {
        let data: any[][] = this.jsonArraysToDataTableForChart(
            report,
            chartMajorAxis,
            this.momentService.longDateFormat,
            chartSeriesName,
            isColumnPercentageType );

        if ( isColumnPercentageType ) {
            this.formatToPercentageForChart( data, [googleChartsBarChartColumn.column] );
        }

        this.sortDataDescending( data, googleChartsBarChartColumn.column );
        data.unshift( [chartMajorAxis, chartSeriesName] );

        return {
            chartType: googleChartsBarChart.chartType,
            dataTable: data.slice( 0, maxBarNumber + 1 ),
            options: this.generateBarChartOptions( maxBarNumber, isColumnPercentageType )
        };
    }

    /**
     * Get google charts pie chart options. 
     * @param {any[]} A json array.
     * @param {string} The column name of major axis.
     * @param {string} The series name.
     * @return {Object} Generated google charts pie chart options.
     */
    getMonthlyDevicePieChartOptions( reports: MonthlyDeviceReport[], chartMajorAxis: string, chartSeriesName: string ): Object {
        let data: any[][] = new Array( deviceReportDeviceTypes.length );

        for ( let i = 0; i < deviceReportDeviceTypes.length; i++ ) {
            data[i] = [deviceReportDeviceTypes[i], 0];

            for ( let j = 0; j < reports.length; j++ ) {
                for ( let k = 0; k < reports[j].report.length; k++ ) {
                    if ( reports[j].report[k].deviceType == deviceReportDeviceTypes[i] ) {
                        data[i][googleChartsPieChartColumn.column] = data[i][googleChartsPieChartColumn.column] + reports[j].report[k][chartSeriesName]
                    }
                }
            }
        }

        data.unshift( [chartMajorAxis, chartSeriesName] );

        return {
            chartType: googleChartsPieChart.chartType,
            dataTable: data,
            options: googleChartsPieChart.options
        };
    }

    /**
     * Transform a json array to an array in google charts data table format. 
     * @param {any[]} A json array.
     * @param {string[]} A column name array.
     * @return {any[][]} An array in google charts data table format.
     */
    jsonArrayToDataTable( jsonArray: any[], columnNames: string[] ): any[][] {
        let dataTableArray: any[][] = new Array( jsonArray.length );

        for ( let i: number = 0; i < jsonArray.length; i++ ) {
            dataTableArray[i] = [];

            for ( let columnName of columnNames ) {
                dataTableArray[i].push( jsonArray[i][columnName] );
            }
        };

        return dataTableArray;
    }

    /**
     * Transform a json array to an array in google charts data table format for monthly device report. 
     * @param {MonthlyDeviceReport[]} A json array.
     * @return {any[][]} An array in google charts data table format.
     */
    jsonArrayToMonthlyDeviceDataTable( monthlyDeviceReports: MonthlyDeviceReport[] ): any[][] {
        let dataTableArray: any[][] = new Array( monthlyDeviceReports.length * deviceReportDeviceTypes.length );

        for ( let i: number = 0; i < monthlyDeviceReports.length; i++ ) {

            for ( let j: number = 0; j < deviceReportDeviceTypes.length; j++ ) {
                dataTableArray[i * deviceReportDeviceTypes.length + j] = [];
                let month: Object = { v: monthlyDeviceReports[i].month, f: this.momentService.getMonthOfDateWithFormat( monthlyDeviceReports[i].month.toString(), this.momentService.longMonthFormat ) };

                for ( let columnName of monthlyDeviceReportTableColumnNames ) {
                    if ( columnName == monthlyDeviceReportTableColumnNames[monthlyDeviceReportColumnName.month] ) {
                        dataTableArray[i * deviceReportDeviceTypes.length + j].push( month );
                    } else {
                        dataTableArray[i * deviceReportDeviceTypes.length + j].push( monthlyDeviceReports[i].report[j][columnName] );
                    }
                }
            }
        };

        return dataTableArray;
    }

    /**
     * Combine two json arrays to an array in google charts data table format for comparison chart. 
     * @param {any[]} A json array of selected data.
     * @param {any[]} A json array of data for comparison.
     * @param {string} Name of major axis.
     * @param {string} Format of column tooltip.
     * @param {string} Name of selected data.
     * @param {string} Name of data for comparison.
     * @param {boolean} Whether the column is percentage type or not. 
     * @param {boolean} Whether the comparison column is percentage type or not. 
     * @return {any[][]} An array in google charts data table format.
     */
    jsonArraysToDataTableForComparisonChart(
        selectedJsonArray: any[],
        comparisonJsonArray: any[],
        majorAxisColumnName: string,
        majorAxisColumnTooltipFormat: string,
        columnName: string,
        comparisonColumnName: string,
        isColumnPercentageType: boolean,
        isComparisonColumnPercentageType: boolean ): any[][] {
        let majorJsonArray: any[];
        if ( selectedJsonArray.length > comparisonJsonArray.length ) {
            majorJsonArray = selectedJsonArray;
        } else {
            majorJsonArray = comparisonJsonArray;
        }
        let dataTableArray: any[][] = new Array( majorJsonArray.length );

        for ( let i: number = 0; i < majorJsonArray.length; i++ ) {
            dataTableArray[i] = [majorJsonArray[i][majorAxisColumnName]];

            if ( i < selectedJsonArray.length ) {
                dataTableArray[i].push( selectedJsonArray[i][columnName] );
                dataTableArray[i].push( this.generateTooltip( selectedJsonArray[i][majorAxisColumnName], majorAxisColumnTooltipFormat, selectedJsonArray[i][columnName], isColumnPercentageType ) );
            } else {
                dataTableArray[i].push( 0 );
                dataTableArray[i].push( '' );
            }

            if ( i < comparisonJsonArray.length ) {
                dataTableArray[i].push( comparisonJsonArray[i][comparisonColumnName] );
                dataTableArray[i].push( this.generateTooltip( comparisonJsonArray[i][majorAxisColumnName], majorAxisColumnTooltipFormat, comparisonJsonArray[i][comparisonColumnName], isColumnPercentageType ) );
            } else {
                dataTableArray[i].push( 0 );
                dataTableArray[i].push( '' );
            }
        };

        return dataTableArray;
    }

    /**
     * Transform a json array to an array in google charts data table format for chart. 
     * @param {any[]} A json array of selected data.
     * @param {string} Name of major axis.
     * @param {string} Format of column tooltip.
     * @param {string} Name of selected data.
     * @param {boolean} Whether the column is percentage type or not. 
     * @return {any[][]} An array in google charts data table format for chart.
     */
    jsonArraysToDataTableForChart(
        jsonArray: any[],
        axisColumnName: string,
        axisColumnTooltipFormat: string,
        columnName: string,
        isColumnPercentageType: boolean ): any[][] {
        let dataTableArray: any[][] = new Array( jsonArray.length );

        for ( let i: number = 0; i < dataTableArray.length; i++ ) {
            dataTableArray[i] = [jsonArray[i][axisColumnName]];
            dataTableArray[i].push( jsonArray[i][columnName] );
        };

        return dataTableArray;
    }

    /**
     * Generate chart options for comparison chart. 
     * @param {any[][]} An array in google charts chart data format.
     * @param {boolean} Whether the column is percentage type or not. 
     * @param {boolean} Whether the comparison column is percentage type or not. 
     * @param {string} The name of a selected series.
     * @param {string} The name of a series for comparison.
     * @param {boolean} Whether the selected serie and the series for comparison are the same one or not.
     * @param {boolean} Whether data is compared in date range comparison or not.
     * @return {any} Chart options.
     */
    generateComparisonChartOptions(
        data: any[][],
        isColumnPercentageType: boolean,
        isComparisonColumnPercentageType: boolean,
        seriesNameDisplay: string,
        comparisonSeriesNameDisplay: string,
        isTheSameSeries: boolean,
        isDateRangeComparison: boolean ): any {
        let options: any = googleChartsLineChart.options;

        options.vAxes = this.generateVAxesOptionsForComparisonChart( data, isColumnPercentageType, isComparisonColumnPercentageType, seriesNameDisplay, comparisonSeriesNameDisplay, isTheSameSeries );
        options.hAxis = this.generateHAxisOptionsForComparisonChart( isDateRangeComparison );

        return options;
    }

    /**
     * Generate chart options for bar chart. 
     * @param {any[][]} An array in google charts chart data format.
     * @param {boolean} Whether the column is percentage type or not.
     * @param {string} The name of a selected series.
     * @return {any} Chart options for bar chart.
     */
    generateBarChartOptions( barNumber: number, isColumnPercentageType: boolean ): any {
        let options: any = googleChartsBarChart.options;

        options.hAxis = {
            minValue: 0,
            format: this.generateYAxisFormat( isColumnPercentageType )
        };

        options.height = barNumber * googleChartsBarChart.barWidth + googleChartsBarChart.minHeight;

        return options;
    }

    /**
     * Format the data of target column to a percentage of a number . 
     * @param {any[][]} A data array for data table.
     * @param {number[]} The index numbers of the target column.
     */
    formatToPercentageForTable( data: any[][], columnIndexNumbers: number[] ): void {
        for ( let i: number = 0; i < data.length; i++ ) {
            for ( let columnIndex of columnIndexNumbers ) {
                if ( Number( data[i][columnIndex] ) > 1 ) {
                    data[i][columnIndex] = { v: 0, f: googleChartsTableEmptyValue };
                } else {
                    data[i][columnIndex] = { v: data[i][columnIndex], f: this.percentPipe.transform( data[i][columnIndex], googleChartsTablePercentageNumberFormat ) };
                }
            }
        }
    }

    /**
     * Format the data of target column to a percentage of a number . 
     * @param {any[][]} A data array for data table.
     * @param {number[]} The Index numbers of the target column.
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
     * @param {number[]} The Index numbers of the target column.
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

    /**
     * Format the data of target column to a month 
     * @param {any[][]} A data array for data table.
     * @param {number[]} The Index numbers of the target column.
     */
    formatToMonth( data: any[][], columnIndexNumbers: number[] ): void {
        let date: Date;

        for ( let i: number = 0; i < data.length; i++ ) {
            for ( let columnIndex of columnIndexNumbers ) {
                date = new Date( data[i][columnIndex] );
                date.setHours( 0, 0, 0, 0 );
                data[i][columnIndex] = { v: date, f: this.momentService.getMonthOfDateWithFormat( data[i][columnIndex], this.momentService.longMonthFormat ) };
            }
        }
    }

    /**
     * Sort data by descending values of specific column
     * @param {any[][]} A data array.
     * @param {number} Index of the specific column.
     */
    sortDataDescending( data: any[][], columnIndex: number ): void {
        data.sort( function( a, b ) {
            return ( a[columnIndex] < b[columnIndex] ? 1 : ( a[columnIndex] > b[columnIndex] ? -1 : 0 ) );
        });
    }

    private generateVAxesOptionsForComparisonChart( data: any[][], isColumnPercentageType: boolean, isComparisonColumnPercentageType: boolean, seriesNameDisplay: string, comparisonSeriesNameDisplay: string, isTheSameSeries: boolean ): any {
        let values: number[] = this.getColumnValuesByColumnIndex( data, googleChartsChartColumn.column );
        let comparisonValues: number[] = this.getColumnValuesByColumnIndex( data, googleChartsChartColumn.comparisonColumn );

        if ( isTheSameSeries ) {
            let yAxisFormat: string = this.generateYAxisFormat( isColumnPercentageType )
            let maxYAxisValue: number = this.generateYAxisMax( [...values, ...comparisonValues], isColumnPercentageType )

            return [{
                title: seriesNameDisplay,
                textStyle: { color: googleChartsChartSeriesColor },
                viewWindow: {
                    min: 0,
                    max: maxYAxisValue
                },
                gridlines: googleChartsChartVAixsGridlinesOptions,
                format: yAxisFormat
            },
            {
                title: comparisonSeriesNameDisplay,
                textStyle: { color: googleChartsChartComparisonSeriesColor },
                viewWindow: {
                    min: 0,
                    max: maxYAxisValue
                },
                gridlines: googleChartsChartVAixsGridlinesOptions,
                format: yAxisFormat
            }];
        } else {

            return [{
                title: seriesNameDisplay,
                textStyle: { color: googleChartsChartSeriesColor },
                viewWindow: {
                    min: 0,
                    max: this.generateYAxisMax( values, isColumnPercentageType )
                },
                gridlines: googleChartsChartVAixsGridlinesOptions,
                format: this.generateYAxisFormat( isColumnPercentageType )
            },
            {
                title: comparisonSeriesNameDisplay,
                textStyle: { color: googleChartsChartComparisonSeriesColor },
                viewWindow: {
                    min: 0,
                    max: this.generateYAxisMax( comparisonValues, isComparisonColumnPercentageType )
                },
                gridlines: googleChartsChartVAixsGridlinesOptions,
                format: this.generateYAxisFormat( isComparisonColumnPercentageType )
            }];
        }
    }

    private generateVAxesOptions( data: any[][], isColumnPercentageType: boolean, seriesNameDisplay: string ): any {
        let values: number[] = this.getColumnValuesByColumnIndex( data, googleChartsChartColumn.column );

        return [{
            title: seriesNameDisplay,
            textStyle: { color: googleChartsChartSeriesColor },
            viewWindow: {
                min: 0,
                max: this.generateYAxisMax( values, isColumnPercentageType )
            },
            gridlines: googleChartsChartVAixsGridlinesOptions,
            format: this.generateYAxisFormat( isColumnPercentageType )
        }];
    }

    private getColumnValuesByColumnIndex( data: any[][], columnIndex: number ): number[] {
        let columnValues: number[] = new Array( data.length );

        for ( let i: number = 0; i < data.length; i++ ) {
            columnValues[i] = data[i][columnIndex];
        }

        return columnValues;
    }

    private generateHAxisOptionsForComparisonChart( isDateRangeComparison: boolean ): any {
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

    private generateTooltip( date: string, dateFormat: string, value: number, isPercentageType ) {
        let tooltipDate: string = this.momentService.getMomentDate( date ).format( dateFormat );
        let tooltipValue: string;

        if ( isPercentageType ) {
            tooltipValue = ( value * 100 ).toFixed( googleChartsChartPercentageDecimalDigit ) + '%';
        } else {
            tooltipValue = value.toString();
        }

        return `${tooltipValue} (${tooltipDate})`;
    }
}