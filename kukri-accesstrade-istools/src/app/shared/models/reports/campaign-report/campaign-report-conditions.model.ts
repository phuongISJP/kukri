import { periodBase } from '../../../constants/reports';

export class CampaignReportConditions {
    public fromDate: string;
    public toDate: string;
    public siteTypes: string;
    public siteCategories: string;
    public selectedPeriodBase: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}