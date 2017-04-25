import { conversionStatus } from '../../constants/reports';
import { BaseReportConditions } from './base-report-conditions.model';

export class BaseDailyReportConditions extends BaseReportConditions {
    public fromDate: string;
    public toDate: string;
    public compareFromDate: string;
    public compareToDate: string;
    public isDateRangeComparison: boolean;

    constructor( fromDate: string, toDate: string ) {
        super();
        
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.compareFromDate = fromDate;
        this.compareToDate = toDate;
    }
}