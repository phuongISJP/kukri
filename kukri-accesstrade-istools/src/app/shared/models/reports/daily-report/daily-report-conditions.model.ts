import { periodBase, publisherType } from '../../../constants/reports';
import {
    Checkbox
} from '../../../models';

export class DailyReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedPeriodBase: string;
    public merchantIds: string;
    public selectedMerchantIds: string;
    public publisherIds: string;
    public selectedPublisherIds: string;
    public campaignIds: string;
    public selectedCampaignIds: string;
    public siteIds: string;
    public selectedCountryCode: string;
    public selectedSiteIds: string;
    public selectedSiteTypes: string;
    public selectedSiteCategories: string;
    public selectedStatuses: Checkbox[];
    public selectedCampaignTypes: Checkbox[];
    public selectedCampaignCategories: string;
    public selectedCampaignStatuses: Checkbox[];
    public selectedPublisherType: string;
    public publisherAgencyId: number;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
        this.selectedPublisherType = publisherType.UNSPECIFIED;
    }
}
