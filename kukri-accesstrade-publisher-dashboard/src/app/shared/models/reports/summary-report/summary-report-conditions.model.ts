import { conversionStatus, periodBase } from '../../../constants/reports';

export class SummaryReportConditions {
    public fromDate: string;
    public toDate: string;
    public compareFromDate: string;
    public compareToDate: string;

    constructor( fromDate: string, toDate: string, compareFromDate: string,
            compareToDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.compareFromDate = compareFromDate;
        this.compareToDate = compareToDate;
    }
}