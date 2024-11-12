export class SiteReportConditionsForDownload {

    public countryCode: string;
    public fromDate: string;
    public toDate: string;
    public periodBase: string;
    public publisherIds: string[];
    public siteIds: string[];
    public siteTypes: string[];
    public siteCategories: string[];
    public merchantIds: string[];
    public campaignIds: string[];
    public campaignTypes: string[];
    public campaignCategories: string[];
    public campaignStatuses: string[];
    public conversionStatuses: string[];
    public publisherAgencyId: number;
    public publisherType: string;
    public isPendingForMerchantPayment: boolean;
    public isMerchantPaymentApproved: boolean;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}