import { conversionStatus, deviceType } from '../../../constants/reports';
import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';

export class DailyCreativeReportConditions extends BaseDailyReportConditions {
    public selectedCreativeId: string;
    public selectedCreativeName: string;

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );
    }
}