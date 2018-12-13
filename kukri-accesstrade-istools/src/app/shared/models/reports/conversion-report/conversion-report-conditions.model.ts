import { periodBase } from '../../../constants/reports';

export class ConversionReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedPeriodBase: string;
    public conversionIds: string;
    public merchantAccountIds: string;
    public publisherAccountIds: string;
    public campaignIds: string;
    public siteIds: string;
    public transactionIds: string;
    public productIds: string;
    public creativeIds: string;
    public resultIds: string;
    public ranks: string;
    public deviceTypes: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}