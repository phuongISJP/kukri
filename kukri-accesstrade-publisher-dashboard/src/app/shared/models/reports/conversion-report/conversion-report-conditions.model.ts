import { ItemGroup } from '../..';
import { conversionStatus, periodBase } from '../../../constants/reports';

export class ConversionReportConditions {
    public fromDate: string;
    public toDate: string;
    public selectedPeriodBase: string;
    public selectedConversionStatus: string;
    public selectedCampaigns : ItemGroup[];
    public invoiceNumber: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
        this.selectedConversionStatus = conversionStatus.approved;
    }
}