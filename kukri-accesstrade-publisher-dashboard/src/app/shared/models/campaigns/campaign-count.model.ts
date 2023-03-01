export class CampaignCount {

    unaffiliatedCampaignCount: number;
    appliedCampaignCount: number;
    affiliatedCampaignCount: number;
    rejectedCampaignCount: number;
    pausedCampaignCount: number;
    terminatedCampaignCount: number;

    constructor( unaffiliatedCampaignCount: number, appliedCampaignCount: number,
        affiliatedCampaignCount: number, rejectedCampaignCount: number, pausedCampaignCount: number, terminatedCampaignCount: number ) {
        this.unaffiliatedCampaignCount = unaffiliatedCampaignCount;
        this.appliedCampaignCount = appliedCampaignCount;
        this.affiliatedCampaignCount = affiliatedCampaignCount;
        this.rejectedCampaignCount = rejectedCampaignCount;
        this.pausedCampaignCount = pausedCampaignCount;
        this.terminatedCampaignCount = terminatedCampaignCount;
    }
}