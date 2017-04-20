import { conversionStatus, deviceType } from '../../../constants/reports';
import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';

export class CreativeReportConditions extends BaseDailyReportConditions {

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );
    }
}