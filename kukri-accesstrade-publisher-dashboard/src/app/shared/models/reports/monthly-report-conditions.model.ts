import { conversionStatus } from '../../constants/reports';

export class MonthlyReportConditions {
    public fromMonth: string;
    public toMonth: string;
    public compareFromMonth: string;
    public compareToMonth: string;
    public selectedConversionStatus: string;
    public selectedCampaignId: string;
    public selectedCampaignName: string;
    public isMonthRangeComparison: boolean;

    constructor( fromMonth: string, toMonth: string ) {
        this.fromMonth = fromMonth;
        this.toMonth = toMonth;
        this.compareFromMonth = fromMonth;
        this.compareToMonth = toMonth;
        this.selectedConversionStatus = conversionStatus.all;
    }
}