import { periodBase } from "../../constants/reports/report-conditions";

export class BaseReportConditions {
    public selectedPeriodBase: string;
    public conversionIds: string;
    public merchantIds: string;
    public publisherIds: string;
    public campaignIds: string;
    public siteIds: string;
    public transactionIds: string;
    public productIds: string;
    public creativeIds: string;
    public resultIds: string;
    public ranks: string;
    public deviceTypes: string;

    constructor() {
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}
