import { BaseMonthlyReportConditions } from '../base-monthly-report-conditions.model';
import { periodBase } from "../../../constants/reports/report-conditions";

export class MonthlyDeviceReportConditions extends BaseMonthlyReportConditions {
    public selectedPeriodBase: string;

    constructor( fromMonth: string, toMonth: string ) {
        super( fromMonth, toMonth );
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}