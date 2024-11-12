export class CampaignReportConditionsForDownload {

    public fromDate: string;
    public toDate: string;
    public publisherIds: string[];
    public siteIds: string[];
    public merchantIds: string[];
    public campaignIds: string[];
    public periodBase: string;
    public publisherAgencyId: number;
    public siteTypes: string[];
    public siteCategories: string[];
    public campaignTypes: string[];
    public campaignCategories: string[];
    public campaignStatuses: string[];
    public conversionStatuses: string[];
    public countryCode: string;
    public publisherType: string;
    public isPendingForMerchantPayment: boolean;
    public isMerchantPaymentApproved: boolean;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}