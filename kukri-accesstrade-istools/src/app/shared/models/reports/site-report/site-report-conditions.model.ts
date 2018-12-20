import { Checkbox } from "../../common/checkbox.model";
import { periodBase } from '../../../constants/reports';

export class SiteReportConditions {
    public selectedPeriodBase: string;
    public selectedStatuses: Checkbox[];
    public fromDate: string;
    public toDate: string;
    public selectedSiteTypes: string;
    public selectedSiteCategories: string;
    public selectedCampaignTypes: Checkbox[];
    public selectedCampaignCategories: string;
    public selectedCampaignStatuses: Checkbox[];

    constructor( fromDate: string, toDate: string ) {
        this.selectedPeriodBase = periodBase.conversionDate;
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}