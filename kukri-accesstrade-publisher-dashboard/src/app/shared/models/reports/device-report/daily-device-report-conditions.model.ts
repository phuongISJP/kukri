import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';
import { periodBase } from "../../../constants/reports/report-conditions";

export class DailyDeviceReportConditions extends BaseDailyReportConditions {
    selectedPeriodBase: string;

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}