import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';
import { performanceBy, periodBase, refereeType } from '../../../constants/reports';

export class RefereeReportConditions extends BaseDailyReportConditions {
    public selectedPeriodBase: string;
    public performanceBy: string;
    public refereeRegistrationFromDate: string;
    public refereeRegistrationToDate: string;
    public selectedRefereeType: string;

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );
        this.selectedPeriodBase = periodBase.conversionDate;
        this.performanceBy = performanceBy.referee;
        this.refereeRegistrationFromDate = fromDate;
        this.refereeRegistrationToDate = toDate;
        this.selectedRefereeType = refereeType.all;
    }
}