import { periodBase } from '../../../constants/reports';
import { Checkbox } from '../../../../shared';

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

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}