import { Checkbox } from "../../common/checkbox.model";
import { periodBase } from '../../../constants/reports';

export class SiteReportConditions {
    public selectedPeriodBase: string;
    public selectedStatuses: Checkbox[];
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

    constructor( fromDate: string, toDate: string ) {
        this.selectedPeriodBase = periodBase.conversionDate;
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}