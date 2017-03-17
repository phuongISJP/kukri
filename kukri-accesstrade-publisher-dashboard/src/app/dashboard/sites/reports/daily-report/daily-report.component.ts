import { Component } from '@angular/core';
import { DAILY_REPORT } from '../../../../shared/mocks/report-daily';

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
        
    }
}