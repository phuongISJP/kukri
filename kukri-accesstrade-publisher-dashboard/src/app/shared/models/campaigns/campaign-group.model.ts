import { Campaign } from './campaign.model';

export class CampaignGroup {
    name: string;
    campaigns: Campaign[];
    description: string;

    constructor( name: string, campaigns:Campaign[], description?:string ) {
        this.name = name;
        this.campaigns = campaigns;
        this.description = description;
    }
}

