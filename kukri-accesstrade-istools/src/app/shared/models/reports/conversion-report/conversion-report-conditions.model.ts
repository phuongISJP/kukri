import {
    notSelectedItem,
    periodBase,
    publisherTypes
} from '../../../constants/reports';
import { Checkbox } from '../../../models';

export class ConversionReportConditions {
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
    public verificationIds: string;
    public productIds: string;
    public creativeIds: string;
    public resultIds: string;
    public ranks: string;
    public deviceTypes: string;
    public publisherAgencyId: number;
    public selectedStatuses: Checkbox[];
    public selectedDeviceTypes: Checkbox[];
    public selectedCountryCode: string;
    public conversionStatuses: string;
    public selectedPublisherType: string;
    public countryCode: string;
    public isNewTest: boolean;
    public page: number;
    public limit: number;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
        this.publisherAgencyId = Number( notSelectedItem.value );
        this.selectedPublisherType = publisherTypes[0].value;
        this.page = 1;
        this.limit = 10;
    }
}