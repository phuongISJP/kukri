import { periodBase } from '../../../constants/reports';

export class DailyReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedPeriodBase: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}
