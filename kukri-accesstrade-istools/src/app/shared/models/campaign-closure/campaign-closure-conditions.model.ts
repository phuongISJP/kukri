import { campaignClosureStatus } from "../../constants/campaign-closure";

export class CampaignClosureConditions {
    public countryCode: string;
    public campaignIds: string;
    public selectedCampaigns: string;
    public fromMonth: string;
    public toMonth: string;
    public selectedCampaignClosureStatus: string;
    public page: number;
    public limit: number;

    constructor( fromMonth: string, toMonth: string ) {
        this.fromMonth = fromMonth;
        this.toMonth = toMonth;
        this.campaignIds = '';
        this.selectedCampaigns = '';
        this.selectedCampaignClosureStatus = campaignClosureStatus.validating;
    }
}
