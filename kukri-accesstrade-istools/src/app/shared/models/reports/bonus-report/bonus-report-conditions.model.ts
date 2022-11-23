import { bonusType, notSelectedItem, periodBase } from '../../../constants';
import { Checkbox } from '../../common';

export class BonusReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedPeriodBase: string;
    public merchantIds: string;
    public selectedMerchants: string;
    public campaignIds: string;
    public selectedCampaigns: string;
    public siteIds: string;
    public selectedSites: string;
    public bonusSettingIds: string;
    public selectedStatuses: Checkbox[];
    public selectedCountryCode: string;
    public countryCode: string;
    public bonusTypes: string;
    public selectedBonusType: string;
    public publisherAgencyId: number;
    public selectedPublisherType: string;
    public page: number;
    public limit: number;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
        this.selectedBonusType = bonusType.all;
        this.page = 1;
        this.limit = 10;
    }
}

export class BonusReportConditionsForDownload {
    public fromDate: string;
    public toDate: string;
    public periodBase: string;
    public bonusType: string;
    public countryCode: string;
    public bonusSettingIds: string[];
    public merchantIds: string[];
    public publisherIds: string[];
    public campaignIds: string[];
    public siteIds: string[];
    public bonusStatuses: string[];
    public isPendingForMerchantPayment: boolean;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}
