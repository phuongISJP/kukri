import { conversionStatus, periodBase } from '../../../constants/reports';
import { ItemGroup } from '../../common';

export class ConversionReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedPeriodBase: string;
    public selectedConversionStatus: string;
    public selectedCampaignIds: string;
    public selectedCampaignNames: string[];
    public invoiceNumber: string;

    constructor( fromDate?: string, toDate?: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
        this.selectedConversionStatus = conversionStatus.approved;
    }
}