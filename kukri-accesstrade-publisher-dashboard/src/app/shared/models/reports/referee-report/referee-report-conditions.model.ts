import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';
import { 
    refereeRegistrationMaxDate,
    refereeRegistrationMinDate,
    periodBase
} from '../../../constants/reports';

export class RefereeReportConditions extends BaseDailyReportConditions {
    public periodBase: string;
    public refereeRegistrationFromDate: string;
    public refereeRegistrationToDate: string;

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );
        this.periodBase = periodBase.conversionDate;
        this.refereeRegistrationFromDate = refereeRegistrationMaxDate;
        this.refereeRegistrationToDate = refereeRegistrationMinDate;
    }
}