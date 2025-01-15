import { notSelectedItem } from '../../../constants/reports';

export class ConversionReportConditionsForDownload {

    public fromDate: string;
    public toDate: string;
    public periodBase: string;
    public conversionIds: string[];
    public merchantIds: string[];
    public publisherIds: string[];
    public campaignIds: string[];
    public siteIds: string[];
    public verificationIds: string[];
    public productIds: string[];
    public creativeIds: string[];
    public resultIds: string[];
    public ranks: string[];
    public deviceTypes: string[];
    public publisherAgencyId: number;
    public conversionStatuses: string[];
    public countryCode: string;
    public publisherType: string;
    public isPendingForMerchantPayment: boolean;
    public isMerchantPaymentApproved: boolean;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.publisherAgencyId = Number( notSelectedItem.value );
    }
}