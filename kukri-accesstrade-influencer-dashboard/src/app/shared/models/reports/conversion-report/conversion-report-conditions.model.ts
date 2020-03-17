export class ConversionReportConditions {
    public fromDate: string;
    public toDate: string;
    public limit: number;
    public offset: number;

    constructor( fromDate: string, toDate: string, limit: number, offset: number) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.limit = limit;
        this.offset = offset;
    }
}