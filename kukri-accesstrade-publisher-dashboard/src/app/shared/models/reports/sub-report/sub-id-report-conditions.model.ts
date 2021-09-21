import { BaseReportConditions } from "../base-report-conditions.model";

export class SubIdReportConditions extends BaseReportConditions {
    selectedSubIdType: string;
    fromDate: string;
    toDate: string;
    constructor( fromDate: string, toDate: string ) {
        super();
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}