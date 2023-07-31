export class CampaignAcceptLinkRule {
    campaignId: number;
    campaignName: string;
    ruleType: string;
    shouldStartWithDomain: string[];

    constructor( campaignId: number,
        campaignName: string,
        ruleType: string,
        shouldStartWithDomain: string[]) {
        this.campaignId = campaignId;
        this.campaignName = campaignName;
        this.ruleType = ruleType;
        this.shouldStartWithDomain = shouldStartWithDomain;
    }
}