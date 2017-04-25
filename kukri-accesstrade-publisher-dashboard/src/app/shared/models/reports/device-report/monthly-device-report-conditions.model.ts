import { conversionStatus } from '../../../constants/reports';
import { BaseMonthlyReportConditions } from '../base-monthly-report-conditions.model';

export class MonthlyDeviceReportConditions extends BaseMonthlyReportConditions {

    constructor( fromMonth: string, toMonth: string ) {
        super( fromMonth, toMonth );
    }
}