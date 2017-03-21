import { Item } from '../../models';

export class CustomReportConditions {
    public fromDate: string;
    public toDate: string;
    public compareFromDate: string;
    public compareToDate: string;
    public selectedConversionStatus: string;
    public selectedDeviceType: string;
    public selectedCampaignId: string;
    public selectedCampaignName: string;
    public selectedCreativeId: string;
    public selectedCreativeName: string;
    public isInDateRangeComparison: boolean;
}