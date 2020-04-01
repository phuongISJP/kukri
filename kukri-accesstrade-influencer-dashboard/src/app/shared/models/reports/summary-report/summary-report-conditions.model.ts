export class SummaryReportConditions {
    public fromDate: string;
    public toDate: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}