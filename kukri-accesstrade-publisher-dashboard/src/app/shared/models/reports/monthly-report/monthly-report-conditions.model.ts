import { BaseMonthlyReportConditions } from '../base-monthly-report-conditions.model';
import { periodBase } from '../../../constants/reports/';

export class MonthlyReportConditions extends BaseMonthlyReportConditions {
    public selectedPeriodBase: string;

    constructor( fromMonth: string, toMonth: string ) {
        super( fromMonth, toMonth );
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}