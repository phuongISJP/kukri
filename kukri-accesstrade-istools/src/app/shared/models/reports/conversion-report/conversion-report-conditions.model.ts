import { periodBase } from '../../../constants/reports';

export class ConversionReportConditions {
    public fromDate: string;
    public toDate: string;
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
    public publisherAgencyId: number;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}