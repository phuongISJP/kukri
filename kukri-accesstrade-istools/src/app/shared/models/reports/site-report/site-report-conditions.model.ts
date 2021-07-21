import { Checkbox } from "../../common/checkbox.model";
import {
    notSelectedItem,
    periodBase,
    publisherTypes
} from '../../../constants/reports';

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
    public selectedCountryCode: string;
    public selectedCampaignTypes: Checkbox[];
    public selectedCampaignCategories: string;
    public selectedCampaignStatuses: Checkbox[];
    public selectedPublisherType: string;
    public publisherAgencyId: number;

    constructor( fromDate: string, toDate: string ) {
        this.selectedPeriodBase = periodBase.conversionDate;
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.publisherAgencyId = Number( notSelectedItem.value );
        this.selectedPublisherType = publisherTypes[0].value;
    }
}