import { Injectable } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { MomentService } from './moment.service';
import {
    CreativeReport,
    DailyDeviceReport,
    GoogleTableOptions,
    MonthlyDeviceReport
} from '../../models';
import {
    deviceReportDeviceTypes,
    fractionalDigitCountInExportedReport,
    googleChartsBarChart,
    googleChartsBarChartConfiguration,
    googleChartsBarChartColumn,
    googleChartsChartAreaMinimumSideSize,
    googleChartsChartAreaPercentageColumnSideSize,
    googleChartsChartIntegerFormat,
    googleChartsChartPercentageDecimalDigit,
    googleChartsChartPercentageFormat,
    googleChartsChartTooltipColumn,
    googleChartsChartWidthForSmartPhone,
    googleChartsComboChart,
    googleChartsComboChartAreaLeft,
    googleChartsComboChartAreaRight,
    googleChartsComboChartColumn,
    googleChartsComboChartComparisonSeriesColor,
    googleChartsComboChartSeriesColor,
    googleChartsComboChartVAixsGridlinesOptions,
    googleChartsComboChartVAixsGridNumber,
    googleChartsLineChart,
    googleChartsLineChartConfiguration,
    googleChartsLineChartColumn,
    googleChartsMediumDateFormat,
    googleChartsPieChart,
    googleChartsPieChartConfiguration,
    googleChartsPieChartColumn,
    googleChartsTable,
    googleChartsTableEmptyValue,
    googleChartsTablePercentageNumberFormat,
    googleChartTableGroupOfRowsColor,
    reportChangeTitle,
    reportColumnName,
    reportColumnType,
    reportFontColor
} from '../../constants';
import { LocalizationService } from './localization.service';
import * as moment from 'moment';
import { BaseReport } from '../../models/reports/base-report.model';
import { SubIdReport } from '../../models/reports/sub-report/sub-id-report.model';

@Injectable()
export class GoogleChartsService {
    private googleChartsChartAreaMinimumLength: number = 2;
    private googleChartsChartAreaSideSizeMultiplier: number = 10;

    constructor( private percentPipe: PercentPipe, private momentService: MomentService, private localizationService: LocalizationService) { }

    /**
     * Get google charts bar chart options.
     * @param {any[]} report - A json array.
     * @param {any[]} comparisonReport - A json array fro comparison.
     * @param {string} from - Start date.
     * @param {string} to - End date.
     * @param {string} compareFrom - Start date for comparison.
     * @param {string} compareTo - End date for comparison.
     * @param {string} dateFormat - Date format of start/end date.
     * @param {string} chartMajorAxis - The column name of major axis.
     * @param {string} chartSeriesName - The series name.
     * @param {string} comparisonChartSeriesName - The series name for comparison.
     * @param {boolean} isColumnPercentageType - Whether the column will be shown in percentage or not.
     * @param {boolean} isComparisonColumnPercentageType - Whether the column for comparison will be shown in percentage or not.
     * @param {boolean} isRangeComparison - Whether the reports are in date range comparison or not.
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
        isRangeComparison: boolean ) {

        let isTheSameSeries: boolean = isRangeComparison || chartSeriesName == comparisonChartSeriesName;
        let chartSeriesNameDisplay: string;
        let comparisonChartSeriesNameDisplay: string;
        if ( isRangeComparison ) {
            comparisonChartSeriesName = chartSeriesName;
            chartSeriesNameDisplay = this.momentService.generateDateRange( from, to, dateFormat );
            comparisonChartSeriesNameDisplay = this.momentService.generateDateRange( compareFrom, compareTo, dateFormat );
        } else {
            chartSeriesNameDisplay = chartSeriesName;
            comparisonChartSeriesNameDisplay = comparisonChartSeriesName;
        }
        let data: any[][] = this.jsonArraysToDataTableForComparisonChart(
            report,
            comparisonReport,
            chartMajorAxis,
            this.momentService.longMonthFormat,
            chartSeriesName,
            comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType );
        this.formatToDate( data, [googleChartsComboChartColumn.majorColumn] );
        if ( isColumnPercentageType ) {
            this.formatToPercentageForChart( data, [googleChartsComboChartColumn.column] );
        }
        if ( isComparisonColumnPercentageType ) {
            this.formatToPercentageForChart( data, [googleChartsComboChartColumn.comparisonColumn] );
        }

        chartSeriesNameDisplay = this.localizationService.localize(chartSeriesNameDisplay);
        comparisonChartSeriesNameDisplay = this.localizationService.localize(comparisonChartSeriesNameDisplay);
        data.unshift( [chartMajorAxis, chartSeriesName, googleChartsChartTooltipColumn, comparisonChartSeriesName, googleChartsChartTooltipColumn] );
        return {
            chartType: googleChartsComboChart.chartType,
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
     * @param {any[]} report - A json array.
     * @param {string[]} columnNames - The column names of the table.
     * @param {boolean} isPeriodComparison - is comparing report with any other period?
     * @return {GoogleTableOptions} - Generated google charts table options.
     */
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison: boolean = false ): GoogleTableOptions {
        let data: any[][] = this.jsonArrayToDataTable( report, columnNames );
        let googleChartTableOptions: {} = googleChartsTable.options;
        googleChartTableOptions['sort'] = 'disable';
        if ( !isPeriodComparison ) {
            let dateColumnIndexNumbers: number[] = this.getColumnsDateIndex( columnNames );
            let monthColumnIndexNumbers: number[] = this.getColumnsMonthIndex( columnNames );
            let percentageColumnIndexNumbers: number[] = this.getPercentageColumnIndexes( columnNames );
            let stringIndexNumbers: number[] = this.getStringColumnIndexes( columnNames );
            this.formatToDate( data, dateColumnIndexNumbers );
            this.formatToMonth( data, monthColumnIndexNumbers );
            this.formatToPercentageForTable( data, percentageColumnIndexNumbers );
            this.formatToStringForTable( data, stringIndexNumbers );
            googleChartTableOptions['sort'] = 'enable';
        }
        let translatedColumnNames = columnNames.slice();
        this.localizationService.localizeMultiple( translatedColumnNames );
        data.unshift( translatedColumnNames );
        return {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartTableOptions
        };
    }

    /**
     * Add report and comparisonReport to 1, for showing up in dataTable
     * @param report - dataTable of original report
     * @param comparisonReport - dataTable of addition report
     * @param changeAmount - Delta value between report and comparisonReport
     * @param changeRate - The percentage of change value;
     * @param columnNameForChangeTitle - the first column name that should
     * @returns {any} - dataTable that include comparison report, change amount and change rate.
     */
    createComparisonReportDataTable( report: any, comparisonReport: any, changeAmount: BaseReport[], changeRate: BaseReport[], columnNameForChangeTitle: string ) {
        if ( changeAmount.length == 0 && changeRate.length == 0 ) {
            return report;
        }
        let dataTableComparisonPartLength: number = report.length > comparisonReport.length ? report.length : comparisonReport.length;
        let dataTable: any = [];
        if ( dataTableComparisonPartLength > 0 ) {
            for ( let index: number = 0; index < dataTableComparisonPartLength; index++ ) {
                let formattedReport: string[] = [];
                let formattedComparisonReport: string[] = [];
                if ( !report[index] && Object.keys( comparisonReport[index] ).length > 0 ) {
                    dataTable.push( this.formatReport( this.cloneObject( comparisonReport[index] ) ) );
                } else if ( !comparisonReport[index] && Object.keys( report[index] ).length > 0 ) {
                    dataTable.push( this.formatReport( this.cloneObject( report[index] ) ) );
                } else {
                    formattedComparisonReport = this.formatReport( this.cloneObject( comparisonReport[index] ) );
                    formattedReport = this.formatReport( this.cloneObject( report[index] ) );
                    let backgroundColorCode: string = index % 2 == 0 ? googleChartTableGroupOfRowsColor.even : googleChartTableGroupOfRowsColor.odd;
                    let formattedChangeAmount: string[] = [];
                    let formattedChangeRate: string[] = [];
                    if ( changeAmount && changeRate ) {
                        formattedChangeAmount = this.formatChangeAmount( this.cloneObject( changeAmount[index] ), columnNameForChangeTitle, backgroundColorCode );
                        formattedChangeRate = this.formatChangeRate( this.cloneObject( changeRate[index] ), columnNameForChangeTitle, backgroundColorCode );
                    }
                    dataTable.push( this.wrapHtmlTagToArray( formattedReport, backgroundColorCode ) );
                    dataTable.push( this.wrapHtmlTagToArray( formattedComparisonReport, backgroundColorCode ) );
                    dataTable.push( formattedChangeAmount );
                    dataTable.push( formattedChangeRate );
                }
            }
        }
        return dataTable;
    }

    /**
     * Remove values in report that dedicate change of report and are wrapped with Html tag
     * and remove % and give its real value.
     * @param report - dataTable.
     */
    createComparisonReportForDownloadingFromDataTable( report: any ) {
        let nonHtmlWrapperReport = this.stripMultiHtmlWrapper( report );
        return this.removePercentageAndGiveBackRealValue( nonHtmlWrapperReport );
    }

    /**
     * Get google charts creative table options.
     * @param {CreativeReport[]} reports - A json array.
     * @param {string[]} creativeReportTableColumnNames - A json array.
     * @return {GoogleTableOptions}  Generated google charts creative table options.
     */
    getCreativeTableOptions( reports: CreativeReport[], creativeReportTableColumnNames: string[] ): GoogleTableOptions {
        let data: any[][] = this.jsonArrayToCreativeDataTable( reports, creativeReportTableColumnNames );

        let percentageColumnIndexNumbers: number[] = this.getPercentageColumnIndexes( creativeReportTableColumnNames );
        this.formatToPercentageForTable( data, percentageColumnIndexNumbers );
        let stringIndexNumbers: number[] = this.getStringColumnIndexes( creativeReportTableColumnNames );
        this.formatToStringForTable( data, stringIndexNumbers )
        let translatedTableColumnNames = creativeReportTableColumnNames.slice();
        this.localizationService.localizeMultiple( translatedTableColumnNames );
        data.unshift( translatedTableColumnNames );

        return {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
        };
    }

    /**
     * Get google charts monthly device table options.
     * @param {MonthlyDeviceReport[]} reports - A json array.
     * @param {MonthlyDeviceReport[]} monthlyDeviceReportTableColumnNames - An array of table column names.
     * @return {GoogleTableOptions} Generated google charts monthly device table options.
     */
    getMonthlyDeviceTableOptions( reports: MonthlyDeviceReport[], monthlyDeviceReportTableColumnNames: string[] ): GoogleTableOptions {
        let data: any[][] = this.jsonArrayToMonthlyDeviceDataTable( reports, monthlyDeviceReportTableColumnNames );

        let percentageColumnIndexNumbers: number[] = this.getPercentageColumnIndexes( monthlyDeviceReportTableColumnNames );
        this.formatToPercentageForTable( data, percentageColumnIndexNumbers );
        let translatedTableColumnNames = monthlyDeviceReportTableColumnNames.slice();
        this.localizationService.localizeMultiple( translatedTableColumnNames );
        data.unshift( translatedTableColumnNames );

        return {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
        };
    }

    /**
     * Get google charts daily device table options.
     * @param {DailyDeviceReport[]} A json array.
     * @param {string []} dailyDeviceReportTableColumnNames - table names
     * @return {GoogleTableOptions} Generated google charts daily device table options.
     */
    getDailyDeviceTableOptions( reports: DailyDeviceReport[], dailyDeviceReportTableColumnNames: string[] ): GoogleTableOptions {
        let data: any[][] = this.jsonArrayToDailyDeviceDataTable( reports, dailyDeviceReportTableColumnNames );
        let percentageColumnIndexNumbers: number[] = this.getPercentageColumnIndexes( dailyDeviceReportTableColumnNames );
        this.formatToPercentageForTable( data, percentageColumnIndexNumbers );
        let translatedTableColumnNames = dailyDeviceReportTableColumnNames.slice();
        this.localizationService.localizeMultiple( translatedTableColumnNames );
        data.unshift( translatedTableColumnNames );
        return {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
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
     * Get google charts pie chart options for monthly device report. et
     * @param {any[]} A json array.
     * @param {string} The column name of major axis.
     * @param {string} The series name.
     * @return {GoogleTableOptions} Generated google charts pie chart options.
     */
    getMonthlyDevicePieChartOptions( reports: MonthlyDeviceReport[], chartMajorAxis: string, chartSeriesName: string ): GoogleTableOptions {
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

        let options: any = googleChartsPieChart.options;
        this.setPieChartOptions( options );

        return {
            chartType: googleChartsPieChart.chartType,
            dataTable: data,
            options: options
        };
    }

    /**
     * Get google charts line chart options for daily device report.
     * @param {any[]} A json array.
     * @param {string} The column name of major axis.
     * @param {string} The series name.
     * @return {GoogleTableOptions} Generated google charts pie chart options.
     */
    getDailyDeviceLineChartOptions( reports: DailyDeviceReport[], chartMajorAxis: string, chartSeriesName: string ): GoogleTableOptions {
        let isColumnPercentageType: boolean = reportColumnType.percentage.indexOf( chartSeriesName ) >= 0;
        let data: any[][] = new Array( reports.length );
        let options: any = googleChartsLineChart.options;

        for ( let i = 0; i < reports.length; i++ ) {
            data[i] = [reports[i].date];

            for ( let j = 0; j < deviceReportDeviceTypes.length; j++ ) {
                for ( let k = 0; k < reports[i].report.length; k++ ) {
                    if ( reports[i].report[k].deviceType == deviceReportDeviceTypes[j] ) {
                        let value: number = reports[i].report[k][chartSeriesName];

                        if ( isColumnPercentageType && Number( value ) > 1 ) {
                            value = 1;
                        }

                        data[i].push( value );
                    }
                }
            }
        }

        this.formatToDate( data, [googleChartsLineChartColumn.majorColumn] );

        let columnIndexes: number[] = Array.from( new Array( deviceReportDeviceTypes.length ) ).map( ( v, i ) => i + googleChartsLineChartColumn.column1 );

        options.vAxes = this.generateVAxesOptions( data, isColumnPercentageType, columnIndexes );

        this.setLineChartOptions( options, isColumnPercentageType );

        data.unshift( ([chartMajorAxis]).concat( deviceReportDeviceTypes ) );

        return {
            chartType: googleChartsLineChart.chartType,
            dataTable: data,
            options: options,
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
                if ( String( jsonArray[i][columnName] ).length > 0 ) {
                    dataTableArray[i].push( jsonArray[i][columnName] );
                }
            }
        }
        return dataTableArray;
    }

    /**
     * Transform a json array to an array in google charts data table format for creative report.
     * @param {CreativeReport[]} creativeReports - A json array.
     * @param {string[]} creativeReportTableColumnNames - A json array.
     * @return {any[][]} An array in google charts data table format.
     */
    jsonArrayToCreativeDataTable( creativeReports: CreativeReport[], creativeReportTableColumnNames: string[] ): any[][] {
        let dataTableArray: any[][] = new Array( creativeReports.length );

        for ( let i: number = 0; i < dataTableArray.length; i++ ) {
            dataTableArray[i] = [];

            for ( let columnName of creativeReportTableColumnNames ) {
                if (columnName == reportColumnName[reportColumnName.creativeId] || columnName == reportColumnName[reportColumnName.creativeName]) {
                    let encodedCampaignName: string = this.encodeURIComponent(creativeReports[i].campaignName);
                    let encodedCreativeName: string = this.encodeURIComponent(creativeReports[i].creativeName);

                    dataTableArray[i].push( {
                        v: creativeReports[i][columnName],
                        f: `<a href="/#/dashboard/sites/reports/creative/daily/${creativeReports[i].campaignId}/${encodedCampaignName}/${creativeReports[i].creativeId}/${encodedCreativeName}">${creativeReports[i][columnName]}</a>`
                    });
                } else {
                    dataTableArray[i].push( creativeReports[i][columnName] );
                }
            }
        }

        return dataTableArray;
    }

    /**
     * Transform a json array to an array in google charts data table format for monthly device report.
     * @param {MonthlyDeviceReport[]} monthlyDeviceReports - A json array.
     * @param {MonthlyDeviceReport[]} monthlyDeviceReportTableColumnNames - An array of table column names.
     * @return {any[][]} An array in google charts data table format.
     */
    jsonArrayToMonthlyDeviceDataTable( monthlyDeviceReports: MonthlyDeviceReport[], monthlyDeviceReportTableColumnNames: string[] ): any[][] {
        let dataTableArray: any[][] = new Array( monthlyDeviceReports.length * deviceReportDeviceTypes.length );

        for ( let i: number = 0; i < monthlyDeviceReports.length; i++ ) {

            for ( let j: number = 0; j < deviceReportDeviceTypes.length; j++ ) {
                dataTableArray[i * deviceReportDeviceTypes.length + j] = [];

                let monthInDefaultFormat: string = monthlyDeviceReports[i].month.toString();
                let monthInLongFormat: string = this.momentService.getMonthOfDateWithFormat( monthInDefaultFormat, this.momentService.longMonthFormat );

                let month: Object = {
                    v: monthlyDeviceReports[i].month,
                    f: `<a href="/#/dashboard/sites/reports/device/daily/${monthInDefaultFormat}">${monthInLongFormat}</a>`
                };

                for ( let columnName of monthlyDeviceReportTableColumnNames ) {
                    if ( columnName == reportColumnName[reportColumnName.month] ) {
                        dataTableArray[i * deviceReportDeviceTypes.length + j].push( month );
                    } else {
                        dataTableArray[i * deviceReportDeviceTypes.length + j].push( monthlyDeviceReports[i].report[j][columnName] );
                    }
                }
            }
        }

        return dataTableArray;
    }

    /**
     * Transform a json array to an array in google charts data table format for daily device report.
     * @param {DailyDeviceReport[]} dailyDeviceReports - A json array.
     * @param {string []} dailyDeviceReportTableColumnNames - table names
     * @return {any[][]} An array in google charts data table format.
     */
    jsonArrayToDailyDeviceDataTable( dailyDeviceReports: DailyDeviceReport[], dailyDeviceReportTableColumnNames: string[] ): any[][] {
        let dataTableArray: any[][] = new Array( dailyDeviceReports.length * deviceReportDeviceTypes.length );

        for ( let i: number = 0; i < dailyDeviceReports.length; i++ ) {

            for ( let j: number = 0; j < deviceReportDeviceTypes.length; j++ ) {
                dataTableArray[i * deviceReportDeviceTypes.length + j] = [];
                let date: Object = {
                    v: dailyDeviceReports[i].date,
                    f: this.momentService.formatDate( this.momentService.getMomentDate( dailyDeviceReports[i].date.toString() ), this.momentService.mediumDateFormat )
                };

                for ( let columnName of dailyDeviceReportTableColumnNames ) {
                    if ( columnName == reportColumnName[reportColumnName.date] ) {
                        dataTableArray[i * deviceReportDeviceTypes.length + j].push( date );
                    } else {
                        dataTableArray[i * deviceReportDeviceTypes.length + j].push( dailyDeviceReports[i].report[j][columnName] );
                    }
                }
            }
        }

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
     * Transform a json array to an array in google charts data table format for sub id report.
     * @param {SubIdReport[]} subIdReport - A json array.
     * @param {string[]} subIdReportTableColumnNames - A json array.
     * @return {any[][]} An array in google charts data table format.
     */
     jsonArrayToSubIdDataTable( subIdReports: SubIdReport[], subIdReportTableColumnNames: string[] ): any[][] {
         return subIdReports.map( (element) => {
              const row = [];
              subIdReportTableColumnNames.forEach(columName =>{
                 row.push(element[columName]);
             });
             return row;
         });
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
        let options: any = googleChartsComboChart.options;

        options.vAxes = this.generateVAxesOptionsForComparisonChart( data, isColumnPercentageType, isComparisonColumnPercentageType, this.getSeriesName(seriesNameDisplay), this.getSeriesName(comparisonSeriesNameDisplay), isTheSameSeries, isDateRangeComparison );
        options.hAxis = this.generateHAxisOptionsForComparisonChart( isDateRangeComparison );

        this.setComboChartArea( options, googleChartsComboChartAreaLeft, isColumnPercentageType, googleChartsComboChartAreaRight, isComparisonColumnPercentageType );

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

        this.setBarChartOptions( options );

        return options;
    }

    /**
     * Get google charts sub id table options.
     * @param {SubIdReport[]} reports - A json array.
     * @param {string[]} subIdReportTableColumnNames - A json array.
     * @return {GoogleTableOptions}  Generated google charts sub id table options.
     */
     getSubIdTableOptions( reports: SubIdReport[], subIdReportTableColumnNames: string[], subIdReportTableColumnNamesDispayed: string[] ): GoogleTableOptions {
        const data: any[][] = this.jsonArrayToSubIdDataTable( reports, subIdReportTableColumnNames );
        const percentageColumnIndexNumbers: number[] = this.getPercentageColumnIndexes( subIdReportTableColumnNames );
        this.formatToPercentageForTable( data, percentageColumnIndexNumbers );
        const stringIndexNumbers: number[] = this.getStringColumnIndexes( subIdReportTableColumnNames );
        this.formatToStringForTable( data, stringIndexNumbers )
        const translatedTableColumnNames = subIdReportTableColumnNamesDispayed.slice();
        this.localizationService.localizeMultiple( translatedTableColumnNames );
        data.unshift( translatedTableColumnNames );
        return {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
        };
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
                    data[i][columnIndex] = {
                        v: data[i][columnIndex],
                        f: this.percentPipe.transform( data[i][columnIndex], googleChartsTablePercentageNumberFormat )
                    };
                }
            }
        }
    }

    /**
     * Format the data of target column to a string.
     * @param {any[][]} A data array for data table.
     * @param {number[]} The Index numbers of the target column.
     */
    formatToStringForTable( data: any[][], columnIndexNumbers: number[] ): void {
        for ( let i: number = 0; i < data.length; i++ ) {
            for ( let columnIndex of columnIndexNumbers ) {
                if ( typeof data[i][columnIndex] === 'object' && data[i][ columnIndex ].v ) {
                    data[i][columnIndex].v = data[i][columnIndex].v.toString();
                } else {
                    data[i][columnIndex] = data[i][columnIndex].toString();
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
        for ( let index: number = 0; index < data.length; index++ ) {
            for ( let columnIndex of columnIndexNumbers ) {
                let date = new Date( data[index][columnIndex] );
                date.setHours( 0, 0, 0, 0 );
                if ( !isNaN( date.getTime() ) ) {
                    data[index][columnIndex] = date;
                }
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
        data.sort( function ( a, b ) {
            return ( a[columnIndex] < b[columnIndex] ? 1 : ( a[columnIndex] > b[columnIndex] ? -1 : 0 ) );
        } );
    }

    /**
     * Visible for testing.
     */
    setComboChartArea( options: any,  defaultLeftSize: number, isColumnPercentageType: boolean, defaultRightSize: number, isComparisonColumnPercentageType: boolean ): void {
        if ( this.isSmartPhoneWidth() ) {
            options.chartArea.left = this.calculateChartAreaSideSize( options.vAxes[0].viewWindow['max'], isColumnPercentageType );
            options.chartArea.right = this.calculateChartAreaSideSize( options.vAxes[1].viewWindow['max'], isComparisonColumnPercentageType );
        } else {
            options.chartArea.left = defaultLeftSize;
            options.chartArea.right = defaultRightSize;
        }
    }

    /**
     * Visible for testing.
     */
    calculateChartAreaSideSize( maxValue: number, isColumnPercentageType: boolean ): number {
        let maxValueLength = maxValue.toString().replace("\.", '').length;
        if( isColumnPercentageType ) {
            return googleChartsChartAreaPercentageColumnSideSize;
        } else {
            if ( maxValueLength < this.googleChartsChartAreaMinimumLength ) {
                return googleChartsChartAreaMinimumSideSize;
            } else {
                return maxValueLength * this.googleChartsChartAreaSideSizeMultiplier;
            }
        }
    }

    /**
     * Visible for testing.
     */
    setPieChartOptions( options: any ): void {
        if ( this.isSmartPhoneWidth() ) {
            options.chartArea.bottom = googleChartsPieChartConfiguration.smartPhone.chartAreaBottom;
            options.chartArea.right = googleChartsPieChartConfiguration.smartPhone.chartAreaRight;
            options.chartArea.height = googleChartsPieChartConfiguration.smartPhone.chartAreaHeight;
            options.chartArea.width = googleChartsPieChartConfiguration.smartPhone.chartAreaWidth;
            options.legend.textStyle.fontSize = googleChartsPieChartConfiguration.smartPhone.legendTextFontSize;
            options.width = googleChartsPieChartConfiguration.smartPhone.chartWidth;
        } else {
            options.chartArea.bottom = googleChartsPieChartConfiguration.pc.chartAreaBottom;
            options.chartArea.right = googleChartsPieChartConfiguration.pc.chartAreaRight;
            options.chartArea.height = googleChartsPieChartConfiguration.pc.chartAreaHeight;
            options.chartArea.width = googleChartsPieChartConfiguration.pc.chartAreaWidth;
            options.legend.textStyle.fontSize = googleChartsPieChartConfiguration.pc.legendTextFontSize;
            options.width = googleChartsPieChartConfiguration.pc.chartWidth;
        }
    }

    /**
     * Visible for testing.
     */
    setLineChartOptions( options: any, isColumnPercentageType: boolean ): void {
        if ( this.isSmartPhoneWidth() ) {
            options.chartArea.left = this.calculateChartAreaSideSize( options.vAxes[0].viewWindow['max'], isColumnPercentageType );
            options.chartArea.right = googleChartsLineChartConfiguration.smartPhone.chartAreaRight;
            options.legend.textStyle['fontSize'] = googleChartsLineChartConfiguration.smartPhone.legendTextFontSize;
        } else {
            options.chartArea.left = googleChartsLineChartConfiguration.pc.chartAreaLeft;
            options.chartArea.right = googleChartsLineChartConfiguration.pc.chartAreaRight;
            options.legend.textStyle['fontSize'] = googleChartsLineChartConfiguration.pc.legendTextFontSize;
        }
    }

    /**
     * Visible for testing.
     */
    setBarChartOptions( options: any ): void {
        if ( this.isSmartPhoneWidth() ) {
            options.chartArea.left = googleChartsBarChartConfiguration.smartPhone.chartAreaLeft;
            options.chartArea.right = googleChartsBarChartConfiguration.smartPhone.chartAreaRight;
        } else {
            options.chartArea.left = googleChartsBarChartConfiguration.pc.chartAreaLeft;
            options.chartArea.right = googleChartsBarChartConfiguration.pc.chartAreaRight;
        }
    }

    /**
     * Visible for testing.
     */
    getSeriesName( seriesName: string ): string {
        return this.isSmartPhoneWidth() ? '' : seriesName;
    }

    /**
     * Visible for testing.
     */
    isSmartPhoneWidth() : boolean {
        return window.innerWidth <= googleChartsChartWidthForSmartPhone;
    }

    /**
     * Visible for testing.
     */
    getColumnMaxValuesByColumnIndex( report: any[][], columnIndexes: number[] ): number[] {
        return report.map(
                item => Math.max.apply( Math, columnIndexes
                            .filter(index => !isNaN(item[index]))
                                    .map(index => item[index])));
    }

    private stripMultiHtmlWrapper( report: any ): string[][] {
        let stripedReport: any[] = [];
        for ( let reportRow of report ) {
            let stripedReportArrayElement: any[] = [];
            for ( let index in reportRow ) {
                stripedReportArrayElement[index] = this.stripHtmlElement( reportRow[index] );
            }
            stripedReport.push( stripedReportArrayElement );
        }
        return stripedReport;
    }

    private removePercentageAndGiveBackRealValue( report: string[][] ) {
        let realReportValue: (string | number) [][] = [];
        for ( let reportRow of report ) {
            let realValueElement: (string | number) [] = [];
            for ( let index in reportRow ) {
                realValueElement = reportRow;
                if ( reportRow[index] && reportRow[index].match( /\d\%/ ) ) {
                    realValueElement[index] = Math.round( Number( reportRow[index].replace( /[\,\%]/g, '' ) ) * 100 ) / Math.pow( 10, fractionalDigitCountInExportedReport );
                }
            }
            realReportValue.push( realValueElement );
        }
        return realReportValue;
    }

    private formatChangeAmount( data: any, columnNameForChangeTitle: string, backgroundColorCode: string ): string[] {
        let additionChangedTitle = this.localizationService.localize( reportChangeTitle.change );
        let formattedChangeAmount = this.formatToPercentageForChangeAmount( data );
        this.setTextColorAndWrapHtmlTag( formattedChangeAmount, backgroundColorCode );
        formattedChangeAmount[columnNameForChangeTitle] = this.wrapHtmlTagAndSetBackgroundColor( additionChangedTitle, backgroundColorCode );
        return formattedChangeAmount;
    }

    private formatChangeRate( data: any, columnNameForChangeTitle: string, backgroundColorCode: string ): string[] {
        let additionChangedTitle = this.localizationService.localize( reportChangeTitle.changeRate );
        let formattedChangeRate = this.formatToPercentageForChangeRate( data );
        this.setTextColorAndWrapHtmlTag( formattedChangeRate, backgroundColorCode );
        formattedChangeRate[columnNameForChangeTitle] = this.wrapHtmlTagAndSetBackgroundColor( additionChangedTitle, backgroundColorCode );
        return formattedChangeRate;
    }

    private formatToDateWhenCompare( data: any ): string[] {
        if ( Object.keys( data ).length > 0 ) {
            for ( let columnIndex of reportColumnType.date ) {
                data[columnIndex] = (this.momentService.formatDate( moment( new Date( data[columnIndex] ) ), this.momentService.longDateFormat )).toString();
            }
            return data;
        }
        return null
    }

    private formatToMonthWhenCompare( data: any ): string[] {
        if ( Object.keys( data ).length > 0 ) {
            for ( let columnIndex of reportColumnType.month ) {
                data[columnIndex] = (this.momentService.formatMonth( moment( new Date( data[columnIndex] ) ), this.momentService.longMonthFormat )).toString();
            }
            return data;
        }
        return null;
    }

    private formatToPercentageForChangeAmount( data: any ): string[] {
        if ( Object.keys( data ).length > 0 ) {
            for ( let columnIndex of reportColumnType.percentage ) {
                data[columnIndex] = this.percentPipe.transform( Number( data[columnIndex] ), googleChartsTablePercentageNumberFormat );
            }
            return data;
        }
        return null;
    }

    private formatToPercentageForChangeRate( data: any ): string[] {
        for ( let index in data ) {
            data[index] = this.percentPipe.transform( Number( data[index] ), googleChartsTablePercentageNumberFormat );
        }
        return data;
    }

    private setTextColorAndWrapHtmlTag( data: string[], backgroundColor: string ) {
        for ( let index in data ) {
            if ( Number( String( data[index] ).replace( /\%/, '' ) ) == 0 ) {
                data[index] = this.wrapHtmlTagAndSetBackgroundColor( googleChartsTableEmptyValue, backgroundColor );
            } else if ( String( data[index] ).match( /^\-/ ) ) {
                data[index] = this.wrapHtmlTagAndSetBackgroundColor( data[index], backgroundColor, reportFontColor.red );
            } else {
                data[index] = this.wrapHtmlTagAndSetBackgroundColor( '+' + data[index], backgroundColor, reportFontColor.green );
            }
        }
    }

    private formatReport( reportItem: any ) {
        let dateTransformedReport: string[] = this.formatToDateWhenCompare( reportItem );
        let monthTransformedReport: string[] = this.formatToMonthWhenCompare( dateTransformedReport );
        return this.formatToPercentageForChangeAmount( monthTransformedReport );
    }

    private wrapHtmlTagToArray( report: any[], colorCode: string ) {
        let wrappedHtmlTagString: string[] = [];
        for ( let index in report ) {
            wrappedHtmlTagString[index] = this.wrapHtmlTagAndSetBackgroundColor( report[index], colorCode );
        }
        return wrappedHtmlTagString;
    }

    private generateVAxesOptionsForComparisonChart( data: any[][], isColumnPercentageType: boolean, isComparisonColumnPercentageType: boolean, seriesNameDisplay: string, comparisonSeriesNameDisplay: string, isTheSameSeries: boolean, isDateRangeComparison: boolean ): any {
        let values: number[] = this.getColumnValuesByColumnIndex( data, [googleChartsComboChartColumn.column] );
        let comparisonValues: number[] = this.getColumnValuesByColumnIndex( data, [googleChartsComboChartColumn.comparisonColumn] );
        if ( isTheSameSeries ) {
            let yAxisFormat: string = this.generateYAxisFormat( isColumnPercentageType );
            let maxYAxisValue: number = this.generateYAxisMax( [...values, ...comparisonValues], isColumnPercentageType );

            return [{
                title: seriesNameDisplay,
                textStyle: { color: googleChartsComboChartSeriesColor },
                viewWindow: {
                    min: 0,
                    max: maxYAxisValue
                },
                gridlines: googleChartsComboChartVAixsGridlinesOptions,
                format: yAxisFormat
            },
            {
                title: comparisonSeriesNameDisplay,
                textStyle: { color: googleChartsComboChartComparisonSeriesColor },
                viewWindow: {
                    min: 0,
                    max: maxYAxisValue
                },
                gridlines: googleChartsComboChartVAixsGridlinesOptions,
                format: yAxisFormat
            }];
        } else {
            let valueYAxisMax: number = this.generateYAxisMax( values, isColumnPercentageType );
            let compareValueYAxisMax: number = this.generateYAxisMax( comparisonValues, isComparisonColumnPercentageType );
            if ( isDateRangeComparison ) {
                valueYAxisMax = compareValueYAxisMax = valueYAxisMax > compareValueYAxisMax
                    ? valueYAxisMax
                    : compareValueYAxisMax;
            }

            return [{
                title: seriesNameDisplay,
                textStyle: { color: googleChartsComboChartSeriesColor },
                viewWindow: {
                    min: 0,
                    max: valueYAxisMax
                },
                gridlines: googleChartsComboChartVAixsGridlinesOptions,
                format: this.generateYAxisFormat( isColumnPercentageType )
            },
            {
                title: comparisonSeriesNameDisplay,
                textStyle: { color: googleChartsComboChartComparisonSeriesColor },
                viewWindow: {
                    min: 0,
                    max: compareValueYAxisMax
                },
                gridlines: googleChartsComboChartVAixsGridlinesOptions,
                format: this.generateYAxisFormat( isComparisonColumnPercentageType )
            }];
        }
    }

    private generateVAxesOptions( data: any[][], isColumnPercentageType: boolean, columnIndexes: number[] ): any {
        return [{
            viewWindow: {
                min: 0,
                max: this.generateYAxisMax( this.getColumnMaxValuesByColumnIndex( data, columnIndexes ), isColumnPercentageType )
            },
            gridlines: googleChartsComboChartVAixsGridlinesOptions,
            format: this.generateYAxisFormat( isColumnPercentageType )
        }];
    }

    private getColumnValuesByColumnIndex( data: any[][], columnIndexes: number[] ): number[] {
        let columnValues: number[] = new Array( data.length );
        for ( let i: number = 0; i < data.length; i++ ) {
            for ( let columnIndex of columnIndexes ) {
                if ( !isNaN( data[ i ][ columnIndex ] ) ) {
                    columnValues[ i ] = data[ i ][ columnIndex ];
                }
                else {
                    columnValues[ i ] = 0;
                }
            }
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
            values.push( googleChartsComboChartVAixsGridNumber );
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

    private wrapHtmlTagAndSetBackgroundColor( value: ( string | number),
                                              colorCode: string, textColorCode: string = '' ): string {
        let spanTag: HTMLElement = document.createElement( 'span' );
        spanTag.style.backgroundColor = colorCode;
        spanTag.style.display = 'block';
        spanTag.style.top = '0';
        spanTag.style.left = '0';
        spanTag.style.padding = '3px 5px';
        spanTag.style.height = '100%';
        spanTag.style.width = '100%';
        spanTag.textContent = String( value );
        if ( textColorCode.length > 0 ) {
            spanTag.style.color = textColorCode;
        }
        return spanTag.outerHTML.replace( /\"/g, '\'' );
    }

    private stripHtmlElement( html: string ): string {
        let divTag: HTMLElement = document.createElement( 'div' );
        divTag.innerHTML = html;

        let node: Node = divTag.firstChild;
        return node.textContent ? String( node.textContent ) : html;
    }

    private getColumnsDateIndex( columnNames: string[] ): number[] {
        let dateColumnIndexNumbers: number[] = [];
        for ( let i: number = 0; i < columnNames.length; i++ ) {
            if ( reportColumnType.date.indexOf( columnNames[i] ) >= 0 ) {
                dateColumnIndexNumbers.push( i );
            }
        }
        return dateColumnIndexNumbers;
    }

    private getColumnsMonthIndex( columnNames: string[] ): number[] {
        let monthColumnIndexNumbers: number[] = [];
        for ( let i: number = 0; i < columnNames.length; i++ ) {
            if ( reportColumnType.month.indexOf( columnNames[i] ) >= 0 ) {
                monthColumnIndexNumbers.push( i );
            }
        }
        return monthColumnIndexNumbers;
    }

    private getPercentageColumnIndexes( columnNames: string[] ): number[] {
        let percentageColumnIndexNumbers: number[] = [];
        for ( let i: number = 0; i < columnNames.length; i++ ) {
            if ( reportColumnType.percentage.indexOf( columnNames[i] ) >= 0 ) {
                percentageColumnIndexNumbers.push( i );
            }
        }
        return percentageColumnIndexNumbers;
    }

    private getStringColumnIndexes( columnNames: string[] ): number[] {
        let stringColumnIndexNumbers: number[] = [];
        for ( let i: number = 0; i < columnNames.length; i++ ) {
            if ( reportColumnType.string.indexOf( columnNames[i] ) >= 0 ) {
                stringColumnIndexNumbers.push( i );
            }
        }
        return stringColumnIndexNumbers;
    }

    private cloneObject( originalObject: any ): any {
        let cloneObj = {};
        for ( let attribute in originalObject ) {
            if ( originalObject[attribute] instanceof Object ) {
                cloneObj[attribute] = this.cloneObject( originalObject[attribute] );
            } else {
                cloneObj[attribute] = originalObject[attribute];
            }
        }
        return cloneObj;

    }

    private encodeURIComponent( str: string ) {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, function ( c ) {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        } );
    }
}