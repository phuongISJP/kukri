import { conversionStatus, deviceType } from '../../constants/reports';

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
    public isDateRangeComparison: boolean;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.compareFromDate = fromDate;
        this.compareToDate = toDate;
        this.selectedConversionStatus = conversionStatus.all;
        this.selectedDeviceType = deviceType.all;
    }
}