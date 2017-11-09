import { conversionStatus } from '../../constants/reports';

export class BaseReportConditions {    
    public selectedConversionStatus: string;
    public selectedCampaignId: string;
    public selectedCampaignName: string;

    constructor() { 
        this.selectedConversionStatus = conversionStatus.all;
    }
}