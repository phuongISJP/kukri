import { periodBase, publisherType } from '../../../constants/reports';
import { Checkbox } from '../../../../shared';

export class CampaignReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedPublishers: string;
    public selectedSites: string;
    public publisherIds: string;
    public siteIds: string;
    public selectedSiteTypes: string;
    public selectedSiteCategories: string;
    public selectedMerchants: string;
    public selectedCampaigns: string;
    public merchantIds: string;
    public campaignIds: string;
    public selectedCampaignTypes: Checkbox[];
    public selectedCampaignCategories: string;
    public selectedCampaignStatuses: Checkbox[];
    public selectedStatuses: Checkbox[];
    public selectedPeriodBase: string;
    public selectedCountryCode: string;
    public publisherAgencyId: number;
    public siteTypes: string;
    public siteCategories: string;
    public campaignTypes: string;
    public campaignCategories: string;
    public campaignStatuses: string;
    public conversionStatuses: string;
    public countryCode: string;
    public selectedPublisherType: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
        this.selectedPublisherType = publisherType.UNSPECIFIED;
    }
}