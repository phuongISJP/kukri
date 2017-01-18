import { Component } from '@angular/core';
import { DAILY_REPORT } from '../../../shared/mock/report-daily';
import { GOOGLE_CHART_LINE_CHART_OPTIONS, GOOGLE_CHART_TABLE_OPTIONS } from '../../../shared/constants';

@Component( {
    templateUrl: 'daily-report.component.html'
})

export class DailyReportComponent {

    dailyReportJsonArray: any[] = [];
    lineChartOptions: any = {};
    tableOptions: any = {};

    constructor() {

    }

    showReport(): void {
        let dataTableForTable: any[][] = new Array();
        let dataTableForChart: any[][] = new Array();
        this.dailyReportJsonArray = DAILY_REPORT;
    
        dataTableForTable[0] = [
            "Date",
            "Impression",
            "Click",
            "CTR",
            "Conversion",
            "Transaction Amount",
            "CVR",
            "Reward",
            "EPC"
        ];

        dataTableForChart[0] = [
            "Date",
            "Impression",
            "Click"
        ];

        for ( let i: number = 0; i < this.dailyReportJsonArray.length; i++ ) {
            dataTableForTable[i + 1] = new Array();
            dataTableForTable[i + 1].push( new Date( this.dailyReportJsonArray[i]['date'] ) );
            dataTableForTable[i + 1].push( this.dailyReportJsonArray[i]['impression'] );
            dataTableForTable[i + 1].push( this.dailyReportJsonArray[i]['click'] );
            dataTableForTable[i + 1].push( this.dailyReportJsonArray[i]['ctr'] );
            dataTableForTable[i + 1].push( this.dailyReportJsonArray[i]['conversion'] );
            dataTableForTable[i + 1].push( this.dailyReportJsonArray[i]['transactionAmount'] );
            dataTableForTable[i + 1].push( this.dailyReportJsonArray[i]['cvr'] );
            dataTableForTable[i + 1].push( this.dailyReportJsonArray[i]['reward'] );
            dataTableForTable[i + 1].push( this.dailyReportJsonArray[i]['epc'] );

            dataTableForChart[i + 1] = new Array();
            dataTableForChart[i + 1].push( new Date( this.dailyReportJsonArray[i]['date'] ) );
            dataTableForChart[i + 1].push( this.dailyReportJsonArray[i]['impression'] );
            dataTableForChart[i + 1].push( this.dailyReportJsonArray[i]['click'] );
        };

        this.lineChartOptions = GOOGLE_CHART_LINE_CHART_OPTIONS;
        this.lineChartOptions.dataTable = dataTableForChart;

        this.tableOptions = GOOGLE_CHART_TABLE_OPTIONS;
        this.tableOptions.dataTable = dataTableForTable;
    }
}