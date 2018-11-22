import { BaseReportConditions } from "../base-report-conditions.model";

export class PublisherSiteReportConditions extends BaseReportConditions {
    public fromDate: string;
    public toDate: string;

    constructor( fromDate: string, toDate: string ) {
        super();
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}