import { conversionStatus, periodBase } from '../../../constants/reports';

export class ConversionReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedPeriodBase: string;
    public selectedConversionStatus = new Array<string>();
    public selectedCampaignId: number;
    public selectedCampaignName: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}