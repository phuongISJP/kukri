import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';
import { periodBase } from '../../../constants/reports';

export class RefereeReportConditions extends BaseDailyReportConditions {
    public periodBase: string;
    public refereeRegistrationFromDate: string;
    public refereeRegistrationToDate: string;

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );
        this.periodBase = periodBase.conversionDate;
        this.refereeRegistrationFromDate = fromDate;
        this.refereeRegistrationToDate = toDate;
    }
}