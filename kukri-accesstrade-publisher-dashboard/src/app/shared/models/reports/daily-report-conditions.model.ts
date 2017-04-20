import { conversionStatus } from '../../constants/reports';

export class DailyReportConditions {
    public fromDate: string;
    public toDate: string;
    public compareFromDate: string;
    public compareToDate: string;
    public selectedConversionStatus: string;
    public selectedCampaignId: string;
    public selectedCampaignName: string;
    public isDateRangeComparison: boolean;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.compareFromDate = fromDate;
        this.compareToDate = toDate;
        this.selectedConversionStatus = conversionStatus.all;
    }
}