import { BaseReportConditions } from "../base-report-conditions.model";
import { Checkbox } from "../../common/checkbox.model";

export class SiteReportConditions extends BaseReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedStatuses: Checkbox[];

    constructor( fromDate: string, toDate: string ) {
        super();
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}