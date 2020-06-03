import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';
import { periodBase } from '../../../constants/reports/report-conditions';

export class RefereeReportConditions extends BaseDailyReportConditions {
    public selectedPeriodBase: string;
    public refereeRegistrationFromDate: string;
    public refereeRegistrationToDate: string;

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );
        this.selectedPeriodBase = periodBase.conversionDate;
        this.refereeRegistrationFromDate = fromDate;
        this.refereeRegistrationToDate = toDate;
    }
}