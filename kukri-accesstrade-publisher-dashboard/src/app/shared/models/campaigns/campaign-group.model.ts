import { Campaign } from './campaign.model';

export class CampaignGroup {
    campaignGroupName: string;
    campaigns: Campaign[];

    constructor( campaignGroupName: string, campaigns:Campaign[] ) {
        this.campaignGroupName = campaignGroupName;
        this.campaigns = campaigns;
    }
}

