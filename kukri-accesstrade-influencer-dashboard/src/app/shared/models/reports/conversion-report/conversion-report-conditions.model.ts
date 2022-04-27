export class ConversionReportConditions {
    public fromDate: string;
    public toDate: string;
    public siteId: string;
    public limit: number;
    public offset: number;

    constructor(fromDate: string, toDate: string, siteId: string, limit: number, offset: number) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.siteId = siteId;
        this.limit = limit;
        this.offset = offset;
    }
}