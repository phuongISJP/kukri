import {bonusType, periodBase} from '../../../constants';
import {Checkbox} from '../../common';

export class BonusReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedPeriodBase: string;
    public conversionIds: string;
    public merchantIds: string;
    public selectedMerchants: string;
    public publisherIds: string;
    public selectedPublishers: string;
    public campaignIds: string;
    public selectedCampaigns: string;
    public siteIds: string;
    public selectedSites: string;
    public publisherAgencyId: number;
    public selectedStatuses: Checkbox[];
    public selectedCountryCode: string;
    public conversionStatuses: string;
    public selectedPublisherType: string;
    public countryCode: string;
    public bonusSettingIds: string;
    public selectedBonusType: string;
    public page: number;
    public limit: number;

    constructor(fromDate: string, toDate: string) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
        this.selectedBonusType = bonusType.all;
        this.page = 1;
        this.limit = 10;
    }
}
