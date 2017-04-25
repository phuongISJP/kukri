import { conversionStatus } from '../../../constants/reports';
import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';

export class DailyReportConditions extends BaseDailyReportConditions {

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );
    }
}