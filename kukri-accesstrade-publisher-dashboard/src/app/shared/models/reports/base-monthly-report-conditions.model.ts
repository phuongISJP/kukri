import { conversionStatus } from '../../constants/reports';
import { BaseReportConditions } from './base-report-conditions.model';

export class BaseMonthlyReportConditions extends BaseReportConditions {
    public fromMonth: string;
    public toMonth: string;
    public compareFromMonth: string;
    public compareToMonth: string;
    public isMonthRangeComparison: boolean;

    constructor( fromMonth: string, toMonth: string ) {
        super();
        
        this.fromMonth = fromMonth;
        this.toMonth = toMonth;
        this.compareFromMonth = fromMonth;
        this.compareToMonth = toMonth;
    }
}